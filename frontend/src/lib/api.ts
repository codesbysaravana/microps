import { useAuthStore } from '../store/useAuthStore';

export const BASE_URL = import.meta.env.VITE_API_URL || 'https://microps.in/api/v1';

interface FetchOptions extends RequestInit {
  data?: any;
}

export const apiClient = async <T>(endpoint: string, options: FetchOptions = {}): Promise<T> => {
  const { data, headers, ...customConfig } = options;
  const token = useAuthStore.getState().token;

  const config: RequestInit = {
    ...customConfig,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}), //if token aint there, this gets token form authstore
      ...headers,
    },
  };

  if (data) {
    config.body = JSON.stringify(data);
  }

  const response = await fetch(`${BASE_URL}${endpoint}`, config);
  const result = await response.json();

  if (!response.ok) {
    if (response.status === 401) {
      // Auto-logout on 401 Unauthorized
      useAuthStore.getState().logout();
    }
    throw new Error(result.message || 'API Error');
  }

  return (result.data !== undefined ? result.data : result) as T;
};




/*  apiClient Flow Overview: Custom fetch wrapper for automated config, auth, and errors.
1. Setup: Takes endpoint/options, grabs payload/headers, and gets user session token from Zustand.
2. Config: Sets 'Content-Type: application/json', injects 'Authorization: Bearer <token>', and merges headers.
3. Body Serialization: Automatically runs JSON.stringify(data) for requests with JSON payloads.
4. Execution: Combines BASE_URL, fires native fetch(), and parses the JSON response immediately.
5. Errors: Throws JS error if not ok; triggers auto-logout immediately on 401 Unauthorized.
6. Return: Unwraps backend data object (result.data) and casts to generic type <T>. */