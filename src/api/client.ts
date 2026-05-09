// Axios client — interceptors unwrap the API envelope and surface clean errors
// Every endpoint returns { success, data, message } so we extract `data` once here

import axios, { AxiosError, type AxiosInstance } from "axios";
import { env } from "@/lib/env";
import type { ApiResponse } from "@/types";

export const api: AxiosInstance = axios.create({
  baseURL: env.API_BASE_URL,
  withCredentials: true,
  timeout: 15_000,
});

api.interceptors.response.use(
  (res) => res,
  (err: AxiosError<ApiResponse>) => {
    // Extract backend's structured error message; never let raw stack leaks reach the UI
    const message =
      err.response?.data?.message ??
      err.message ??
      "Network error. Please check your connection.";
    return Promise.reject(new Error(message));
  }
);

// Helper: unwrap envelope. We DON'T unwrap in the interceptor because we sometimes need pagination
export const unwrap = <T>(payload: ApiResponse<T>): T => {
  if (!payload.success || payload.data === undefined) {
    throw new Error(payload.message ?? "Request failed");
  }
  return payload.data;
};
