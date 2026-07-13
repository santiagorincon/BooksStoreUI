import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { MatTooltipModule } from '@angular/material/tooltip';

import { Book } from '../../models/book.model';
import { Author } from '../../models/author.model';
import { BookService } from '../../services/book.service';
import { AuthorService } from '../../services/author.service';

@Component({
  selector: 'app-book-list',
  standalone: true,
  imports: [
    RouterLink,
    DatePipe,
    MatTableModule,
    MatButtonModule,
    MatIconModule,
    MatCardModule,
    MatTooltipModule,
  ],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.scss',
})
export class BookListComponent implements OnInit {

  displayedColumns = ['title', 'author', 'releaseDate', 'actions'];

  books: Book[] = [];
  authors: Author[] = [];

  constructor(
    protected readonly bookService: BookService,
    protected readonly authorService: AuthorService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
    this.loadAuthors();
  }

  private loadBooks(): void {
    this.bookService.getAll().subscribe({
      next: books => this.books = books,
      error: error => console.error(error)
    });
  }

  private loadAuthors(): void {
    this.authorService.getAll().subscribe({
      next: authors => this.authors = authors,
      error: error => console.error(error)
    });
  }

  authorNameFor(authorId: string): string {
    return this.authors.find(author => author.id === authorId)?.name ?? 'Unknown';
  }

  deleteBook(id: string): void {
    if (!confirm('Are you sure you want to delete this book?')) {
      return;
    }

    this.bookService.delete(id).subscribe({
      next: () => this.loadBooks(),
      error: error => console.error(error)
    });
  }

}