import { Component, inject } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { BookService } from '../../services/book.service';

@Component({
  selector: 'app-book-list',
  imports: [AsyncPipe],
  templateUrl: './book-list.html',
  styleUrl: './book-list.css',
  standalone: true,
})
export class BookList {
  private readonly bookService = inject(BookService);

  books = this.bookService.findAll();
}
