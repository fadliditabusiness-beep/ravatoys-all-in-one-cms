import { PHASE_PRODUCTION_BUILD } from "next/constants";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://127.0.0.1:8000/api";

// ISR window: pages are cached and served from this data until the window
// elapses, then Next revalidates in the background on the next request.
const REVALIDATE_SECONDS = Number(
  process.env.NEXT_PUBLIC_REVALIDATE_SECONDS ?? 60,
);

// The CMS sits on shared hosting that answers 508 (and sometimes 429/503) when
// too many requests arrive at once. Those clear up within moments, so wait and
// try again instead of failing the page or the whole build.
const RETRYABLE_STATUSES = new Set([429, 502, 503, 504, 508]);
const RETRY_DELAYS_MS = [500, 1000, 2000];

async function fetchWithRetry(
  url: string,
  init: RequestInit,
): Promise<Response> {
  for (const delay of RETRY_DELAYS_MS) {
    const res = await fetch(url, init);
    if (!RETRYABLE_STATUSES.has(res.status)) return res;
    // Jitter keeps parallel callers from retrying in lockstep.
    await new Promise((resolve) =>
      setTimeout(resolve, delay + Math.random() * 250),
    );
  }
  return fetch(url, init);
}

type ApiEnvelope<T> = { data: T };

async function request<T>(
  path: string,
  options?: { revalidate?: number },
): Promise<T> {
  try {
    const res = await fetchWithRetry(`${API_BASE_URL}${path}`, {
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
