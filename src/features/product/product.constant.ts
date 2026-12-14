export const PRODUCT_NOT_FOUND = "Product not found";

export const API_ROUTE = "/api/products";
export const PRODUCT_TEST_ROUTE = {
  GET_PRODUCTS: `${API_ROUTE}`,
  GET_PRODUCT: (id: string) => `${API_ROUTE}/${id}`,
  CREATE_PRODUCT: `${API_ROUTE}`,
  UPDATE_PRODUCT: (id: string) => `${API_ROUTE}/${id}`,
  DELETE_PRODUCT: (id: string) => `${API_ROUTE}/${id}`,
}
