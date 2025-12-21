/**
 * fetchModel - Fetch a model from the backend server.
 * Makes a GET request to the backend API and returns the JSON response.
 *
 * @param {string} endpoint   The endpoint path (e.g., "/api/user/list", "/user/123")
 * @returns {Promise}         Promise that resolves to the model data from the backend
 *
 */
async function fetchModel(endpoint) {
  try {
    const BASE_URL = "http://localhost:5000";
    const url = endpoint.startsWith("http") ? endpoint : `${BASE_URL}${endpoint}`;
    
    const response = await fetch(url, {
      credentials: "include", // Include cookies/session
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching model:", error);
    throw error;
  }
}

export default fetchModel;
