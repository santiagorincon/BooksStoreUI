import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthorService } from '../../services/author.service';

@Component({
  selector: 'app-author-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
  ],
  templateUrl: './author-form.component.html',
  styleUrl: './author-form.component.scss',
})
export class AuthorFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly authorService = inject(AuthorService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  isEditMode = false;
  authorId: string | null = null;

  form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
  });

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.authorService.getById(idParam).subscribe({
        next: (author) => {
          if (author) {
          this.isEditMode = true;
          this.authorId = author.id;
          this.form.patchValue({ name: author.name });
        }
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }

  save(): void {
  if (this.form.invalid) {
    this.form.markAllAsTouched();
    return;
  }

  const payload = {
    name: this.form.value.name!.trim()
  };

  if (this.isEditMode && this.authorId) {
    this.authorService.update(this.authorId, payload).subscribe({
      next: () => this.router.navigate(['/authors']),
      error: error => console.error(error)
    });
  } else {
    this.authorService.create(payload).subscribe({
      next: () => this.router.navigate(['/authors']),
      error: error => console.error(error)
    });
  }
}

  cancel(): void {
    this.router.navigate(['/authors']);
  }
}
