import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Author, AuthorInput } from '../models/author.model';

@Injectable({
  providedIn: 'root'
})
export class AuthorService {

  private readonly http = inject(HttpClient);

  private readonly apiUrl = 'https://localhost:7108/api/authors';

  getAll(): Observable<Author[]> {
    return this.http.get<Author[]>(this.apiUrl);
  }

  getById(id: string): Observable<Author> {
    return this.http.get<Author>(`${this.apiUrl}/${id}`);
  }

  create(input: AuthorInput): Observable<Author> {
    return this.http.post<Author>(this.apiUrl, input);
  }

  update(id: string, input: AuthorInput): Observable<void> {
    return this.http.put<void>(`${this.apiUrl}/${id}`, input);
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}