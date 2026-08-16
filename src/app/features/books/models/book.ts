export interface Book {
  id: number;
  title: string;
  isbn: string;
  releaseDate: string;
  releasePlace: string;
  language: string;
  pageCount: number;
  publishedYear: number;
  category: string;
  price: number;
  rating: number;
  reviewCount: number;
  stock: number;
  available: boolean;
  coverUrl: string;
  description: string;
}
