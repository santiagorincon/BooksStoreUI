import { Routes } from '@angular/router';
import { BookListComponent } from './books/book-list/book-list.component';
import { BookFormComponent } from './books/book-form/book-form.component';
import { AuthorListComponent } from './authors/author-list/author-list.component';
import { AuthorFormComponent } from './authors/author-form/author-form.component';
import { BrowseComponent } from './browse/browse.component';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './auth/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'browse', pathMatch: 'full' },
  { path: 'browse', component: BrowseComponent, title: 'Public Catalog' },
  { path: 'login', component: LoginComponent, title: 'Sign In' },
  {
    path: 'books',
    component: BookListComponent,
    title: 'Manage Books',
    canActivate: [authGuard],
  },
  {
    path: 'books/new',
    component: BookFormComponent,
    title: 'New Book',
    canActivate: [authGuard],
  },
  {
    path: 'books/:id/edit',
    component: BookFormComponent,
    title: 'Edit Book',
    canActivate: [authGuard],
  },
  {
    path: 'authors',
    component: AuthorListComponent,
    title: 'Manage Authors',
    canActivate: [authGuard],
  },
  {
    path: 'authors/new',
    component: AuthorFormComponent,
    title: 'New Author',
    canActivate: [authGuard],
  },
  {
    path: 'authors/:id/edit',
    component: AuthorFormComponent,
    title: 'Edit Author',
    canActivate: [authGuard],
  },

  { path: '**', redirectTo: 'browse' },
];
