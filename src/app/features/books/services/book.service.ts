import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Book } from '../models/book';
import { Page } from '../../../shared/models/page';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private readonly apiUrl = '/api/books';

  private readonly http: HttpClient = inject(HttpClient);

  findAll(): Observable<Page<Book>> {
    return this.http.get<Page<Book>>(this.apiUrl);
  }

  findById(id: number) {
    return this.http.get<Book>(`${this.apiUrl}/${id}`);
  }
}
