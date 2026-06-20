import axios from "axios";

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  withCredentials: true, // Keep this! It's still good practice.
});

// The Interceptor: This runs right before every request leaves the frontend
axiosInstance.interceptors.request.use(
  async (config) => {
    // Check if Clerk is loaded in the browser
    if (window.Clerk && window.Clerk.session) {
      try {
        // Ask Clerk for a fresh authentication token
        const token = await window.Clerk.session.getToken();
        
        if (token) {
          // Attach the token to the headers
          config.headers.Authorization = `Bearer ${token}`;
        }
      } catch (error) {
        console.error("Error attaching Clerk token:", error);
      }
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;