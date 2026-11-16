import { PHASE_PRODUCTION_BUILD } from "next/constants";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api";

// ISR window: pages are cached and served from this data until the window
// elapses, then Next revalidates in the background on the next request.
const REVALIDATE_SECONDS = Number(
  process.env.NEXT_PUBLIC_REVALIDATE_SECONDS ?? 60,
);

type ApiEnvelope<T> = { data: T };

async function request<T>(
  path: string,
  options?: { revalidate?: number },
): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: options?.revalidate ?? REVALIDATE_SECONDS },
    });

    if (!res.ok) {
      throw new ApiError(res.status, path);
    }

    const json: ApiEnvelope<T> = await res.json();
    return json.data;
  } catch (error) {
    // The API isn't reachable while `next build` prerenders pages, e.g. when
    // building the frontend Docker image before the backend container
    // exists. Fall back to an empty list so the build succeeds; ISR
    // revalidation fills in real data once both services are running.
    if (
      process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD &&
      !(error instanceof ApiError)
    ) {
      return [] as T;
    }
    throw error;
  }
}

export class ApiError extends Error {
  constructor(
    public status: number,
    path: string,
  ) {
    super(`API request to ${path} failed with status ${status}`);
  }
}

export async function apiGet<T>(
  path: string,
  options?: { revalidate?: number },
): Promise<T> {
  return request<T>(path, options);
}

export async function apiGetOrNull<T>(
  path: string,
  options?: { revalidate?: number },
): Promise<T | null> {
  try {
    return await request<T>(path, options);
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
