export const UNIT_NOT_FOUND = "Unit not found";

export const API_ROUTE = "/api/units";
export const UNITS_TEST_ROUTE = {
  GET_UNITS: `${API_ROUTE}`,
  GET_UNIT: (id: string) => `${API_ROUTE}/${id}`,
  CREATE_UNIT: `${API_ROUTE}`,
  UPDATE_UNIT: (id: string) => `${API_ROUTE}/${id}`,
  DELETE_UNIT: (id: string) => `${API_ROUTE}/${id}`,
}
