export interface Author {
  id: string;
  name: string;
}

export type AuthorInput = Omit<Author, 'id'>;
