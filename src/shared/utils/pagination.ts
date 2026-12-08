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
  cursor?: string;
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
    cursor,
  } = query;

  const currentPage = cursor
    ? Number(Buffer.from(cursor, "base64url").toString())
    : Math.max(1, page);

  const offset = (currentPage - 1) * perPage;

  const [rows, totalResult] = await Promise.all([
    data(offset, perPage, where),
    countQuery(where),
  ]);

  const total = Number(totalResult[0].total);
  const totalPages = Math.ceil(total / perPage);

  const encodeCursor = (page: number) =>
    Buffer.from(String(page)).toString("base64url");

  return {
    data: rows,
    pagination: {
      total,
      perPage,
      from: rows.length ? offset + 1 : null,
      to: rows.length ? offset + rows.length : null,
      currentPage,
      nextCursor:
        currentPage < totalPages ? encodeCursor(currentPage + 1) : null,
      prevCursor:
        currentPage > 1 ? encodeCursor(currentPage - 1) : null,
    },
  };
}
