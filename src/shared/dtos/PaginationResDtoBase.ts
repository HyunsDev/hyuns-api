export class PaginationResBaseDto<T> {
  data: T[];
  meta: {
    page: number;
    take: number;
    totalItems: number;
    totalPages: number;
  };
}
