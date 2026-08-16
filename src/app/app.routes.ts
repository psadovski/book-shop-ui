import { Routes } from '@angular/router';
import { BookList } from './features/books/components/book-list/book-list';
import { BookDetails } from './features/books/pages/book-details/book-details';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'books',
    pathMatch: 'full'
  },
  {
    path: 'books',
    component: BookList
  },
  {
    path: 'books/:id',
    component: BookDetails
  }
];
