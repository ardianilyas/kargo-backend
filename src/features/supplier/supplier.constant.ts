export const SUPPLIER_NOT_FOUND = "Supplier not foung";

export const API_ROUTE = "/api/suppliers";

export const SUPPLIER_TEST_ROUTE = {
  GET_SUPPLIERS: `${API_ROUTE}`,
  GET_SUPPLIER: (id: string) => `${API_ROUTE}/${id}`,
  CREATE_SUPPLIER: `${API_ROUTE}`,
  UPDATE_SUPPLIER: (id: string) => `${API_ROUTE}/${id}`,
  STATUS_SUPPLIER: (id: string) => `${API_ROUTE}/${id}/status`,
}
