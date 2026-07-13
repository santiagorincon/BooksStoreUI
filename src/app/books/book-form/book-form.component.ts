import { Component, OnInit, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { BookService } from '../../services/book.service';
import { AuthorService } from '../../services/author.service';
import { Author } from '../../models/author.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatDatepickerModule,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './book-form.component.html',
  styleUrl: './book-form.component.scss',
})
export class BookFormComponent implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly bookService = inject(BookService);
  protected readonly authorService = inject(AuthorService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  authors: Author[] = [];
  
  isEditMode = false;
  bookId: string | null = null;

  form = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(1)]],
    authorId: [null as string | null, Validators.required],
    releaseDate: [null as Date | null, Validators.required],
  });

  ngOnInit(): void {
    this.loadData();
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.bookService.getById(idParam).subscribe({
        next: (book) => {
          if (book) {
          this.isEditMode = true;
          this.bookId = book.id;
          
          this.form.patchValue({
            title: book.title,
            authorId: book.authorId,
            releaseDate: new Date(book.releaseDate)
          });
        }
        },
        error: (err) => {
          console.error(err);
        }
      });
    }
  }

  
  private loadData(): void {
    this.authorService.getAll().subscribe({
      next: (authors) => {
        this.authors = authors;
      },
      error: error => console.error(error)
    });
  }

  save(): void {

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { title, authorId, releaseDate } = this.form.value;

    const payload = {
      title: title!.trim(),
      authorId: authorId!,
      releaseDate: this.toIsoDate(releaseDate!)
    };

    if (this.isEditMode && this.bookId) {

      this.bookService
        .update(this.bookId, payload)
        .subscribe({
          next: () => this.router.navigate(['/books']),
          error: error => console.error(error)
        });

    } else {

      this.bookService
        .create(payload)
        .subscribe({
          next: () => this.router.navigate(['/books']),
          error: error => console.error(error)
        });

    }

  }

  cancel(): void {
    this.router.navigate(['/books']);
  }

  private toIsoDate(date: Date): string {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }
}
