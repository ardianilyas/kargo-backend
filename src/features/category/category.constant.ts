export const CATEGORY_NOT_FOUND = "Category not found";
export const CATEGORY_FAILED_TO_CREATE = "Failed to create category"

export const API_ROUTE = "/api/categories";

export const CATEGORY_TEST_ROUTE = {
  GET_CATEGORIES: `${API_ROUTE}`,
  GET_CATEGORY: (id: string) => `${API_ROUTE}/${id}`,
  CREATE_CATEGORY: `${API_ROUTE}`,
  UPDATE_CATEGORY: (id: string) => `${API_ROUTE}/${id}`,
  DELETE_CATEGORY: (id: string) => `${API_ROUTE}/${id}`,
}
