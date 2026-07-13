export interface Book {
  id: string;
  title: string;
  authorId: string;
  releaseDate: string;
}

export type BookInput = Omit<Book, 'id'>;
