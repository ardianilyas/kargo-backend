export const SUPPLIER_PRODUCT_NOT_FOUND = "Supplier product not found";

export const API_ROUTE = "/api/suppliers";
export const SUPPLIER_PRODUCT_TEST_ROUTE = {
  GET_SUPPLIER_PRODUCTS: (supplierId: string) => `${API_ROUTE}/${supplierId}/products`,
  GET_SUPPLIER_PRODUCT: (supplierId: string, productId: string) => `${API_ROUTE}/${supplierId}/products/${productId}`,
  CREATE_SUPPLIER_PRODUCTS: (supplierId: string) => `${API_ROUTE}/${supplierId}/products`,
  UPDATE_SUPPLIER_PRODUCT: (supplierId: string, productId: string) => `${API_ROUTE}/${supplierId}/products/${productId}`,
  CHANGE_SUPPLIER_PRODUCT_STATUS: (supplierId: string, productId: string) => `${API_ROUTE}/${supplierId}/products/${productId}/status`,
}
