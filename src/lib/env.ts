// Type-safe environment access — fails loudly during dev if a required var is missing
// rather than silently falling back to undefined and breaking at runtime

const required = (key: string, value: string | undefined): string => {
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const env = {
  API_BASE_URL: required("VITE_API_BASE_URL", import.meta.env.VITE_API_BASE_URL),
  SOCKET_URL: required("VITE_SOCKET_URL", import.meta.env.VITE_SOCKET_URL),
  IS_DEV: import.meta.env.DEV,
} as const;
