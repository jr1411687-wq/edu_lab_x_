import type { ApiResponse } from "@/types/api";

export class ApiClientError extends Error {
  status: number;
  code: string;

  constructor(message: string, status: number, code = "API_ERROR") {
    super(message);
    this.name = "ApiClientError";
    this.status = status;
    this.code = code;
  }
}

export async function apiFetch<T>(
  path: string,
  init?: RequestInit
): Promise<T> {
  const response = await fetch(path, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      ...init?.headers,
    },
  });

  const payload = (await response.json()) as ApiResponse<T>;

  if (!response.ok || !payload.ok) {
    const errorMessage = !payload.ok
      ? payload.error.message
      : `Request failed with status ${response.status}`;
    const errorCode = !payload.ok ? payload.error.code : "HTTP_ERROR";
    throw new ApiClientError(errorMessage, response.status, errorCode);
  }

  return payload.data;
}
