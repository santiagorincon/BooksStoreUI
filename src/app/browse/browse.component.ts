import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { MatTabsModule } from '@angular/material/tabs';
import { MatTableModule } from '@angular/material/table';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';

import { Book } from '../models/book.model';
import { Author } from '../models/author.model';
import { AuthService } from '../auth/auth.service';
import { BrowseService } from '../services/browse.service';

@Component({
  selector: 'app-browse',
  standalone: true,
  imports: [
    DatePipe,
    RouterLink,
    MatTabsModule,
    MatTableModule,
    MatCardModule,
    MatIconModule,
    MatButtonModule,
  ],
  templateUrl: './browse.component.html',
  styleUrl: './browse.component.scss',
})
export class BrowseComponent implements OnInit {

  bookColumns = ['title', 'author', 'releaseDate'];
  authorColumns = ['name', 'bookCount'];

  books: Book[] = [];
  authors: Author[] = [];

  constructor(
    private readonly browseService: BrowseService,
    public readonly authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadBooks();
    this.loadAuthors();
  }

  private loadBooks(): void {
    this.browseService.getAllBooks().subscribe({
      next: books => this.books = books,
      error: error => console.error(error)
    });
  }

  private loadAuthors(): void {
    this.browseService.getAllAuthors().subscribe({
      next: authors => this.authors = authors,
      error: error => console.error(error)
    });
  }

  authorNameFor(authorId: string): string {
    return this.authors.find(author => author.id === authorId)?.name ?? 'Unknown';
  }

  bookCountFor(authorId: string): number {
    return this.books.filter(book => book.authorId === authorId).length;
  }

}