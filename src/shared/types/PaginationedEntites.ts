export type PaginationEntities<T> = {
  data: T[];
  meta: {
    page: number;
    take: number;
    totalItems: number;
    totalPages: number;
  };
};
