import { Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';
import { forkJoin } from 'rxjs';

import { Author } from '../../models/author.model';
import { Book } from '../../models/book.model';
import { AuthorService } from '../../services/author.service';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-author-list',
  standalone: true,
  imports: [
    RouterLink,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTooltipModule,
  ],
  templateUrl: './author-list.component.html',
  styleUrl: './author-list.component.scss',
})
export class AuthorListComponent implements OnInit {

  displayedColumns = ['name', 'bookCount', 'actions'];

  authors: Author[] = [];
  books: Book[] = [];

  constructor(
    protected readonly authorService: AuthorService,
    private readonly bookService: BookService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  private loadData(): void {
    forkJoin({
      authors: this.authorService.getAll(),
      books: this.bookService.getAll()
    }).subscribe({
      next: ({ authors, books }) => {
        this.authors = authors;
        this.books = books;
      },
      error: error => console.error(error)
    });
  }

  bookCountFor(authorId: string): number {
    return this.books.filter(book => book.authorId === authorId).length;
  }

  deleteAuthor(id: string): void {

    if (this.bookCountFor(id) > 0) {
      alert('This author cannot be deleted because they have books assigned. Please remove or reassign those books first.');
      return;
    }

    if (!confirm('Are you sure you want to delete this author?')) {
      return;
    }

    this.authorService.delete(id).subscribe({
      next: () => this.loadData(),
      error: error => console.error(error)
    });
  }

}