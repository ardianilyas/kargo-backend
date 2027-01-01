type PaginateOptions = {
  data: (offset: number, limit: number, where?: any) => any;
  count: (where?: any) => any;
  page?: number;
  perPage?: number;
  cursor?: string;
};

export type PaginationParams = {
  page?: number;
  perPage?: number;
}

export async function paginate(
  query: PaginateOptions,
  where?: any
) {
  const {
    data,
    count: countQuery,
    page = 1,
    perPage = 10,
  } = query;

  const currentPage = Math.max(1, page);
  const offset = (currentPage - 1) * perPage;

  const [rows, totalResult] = await Promise.all([
    data(offset, perPage, where),
    countQuery(where),
  ]);

  const total = Number(totalResult[0].total);
  const totalPages = Math.ceil(total / perPage);

  return {
    data: rows,
    pagination: {
      total,
      perPage,
      from: rows.length ? offset + 1 : null,
      to: rows.length ? offset + rows.length : null,
      currentPage,
      totalPages,
      nextPage:
        currentPage < totalPages ? currentPage + 1 : null,
      prevPage:
        currentPage > 1 ? currentPage - 1 : null,
    },
  };
}
