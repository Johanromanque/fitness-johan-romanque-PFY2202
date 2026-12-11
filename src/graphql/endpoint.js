export const API_BASE_URL = new URL('./', window.location.href).href;
export const REST_ENTRENAMIENTOS_ENDPOINT = `${API_BASE_URL}api/entrenamientos`;
export const GRAPHQL_ENDPOINT = `${API_BASE_URL}graphql`;
