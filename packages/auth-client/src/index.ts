/**
 * @snapjob/auth-client
 *
 * Shared authentication utilities for all Next.js frontends.
 * Wraps Firebase Auth + axios interceptors + AuthEngine proxy helpers.
 * Full implementation on Day 3-4.
 */

import axios from "axios";
import type { ClientMetadata, SessionCreateResponse } from "@snapjob/types";

// ============================================================
// Axios instance with auth interceptor
// ============================================================

const API_URL = typeof window !== "undefined"
  ? (process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000")
  : "http://localhost:4000";

export const apiClient = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
});

// Firebase token interceptor will be added on Day 3
// apiClient.interceptors.request.use(async (config) => {
//   const token = await getFirebaseIdToken();
//   if (token) config.headers.Authorization = `Bearer ${token}`;
//   return config;
// });

// ============================================================
// Client Metadata Collection
// ============================================================

export function collectClientMetadata(): ClientMetadata {
  if (typeof window === "undefined") {
    return {
      deviceType: "server",
      os: "server",
      browser: "server",
      userAgent: "server",
    };
  }

  const ua = navigator.userAgent;
  return {
    deviceType: /Mobile|Android|iPhone/i.test(ua) ? "mobile" : "desktop",
    os: getOS(ua),
    browser: getBrowser(ua),
    userAgent: ua,
  };
}

function getOS(ua: string): string {
  if (/Mac/i.test(ua)) return "macOS";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Linux/i.test(ua)) return "Linux";
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad/i.test(ua)) return "iOS";
  return "Unknown";
}

function getBrowser(ua: string): string {
  if (/Chrome/i.test(ua) && !/Edg/i.test(ua)) return "Chrome";
  if (/Firefox/i.test(ua)) return "Firefox";
  if (/Safari/i.test(ua) && !/Chrome/i.test(ua)) return "Safari";
  if (/Edg/i.test(ua)) return "Edge";
  return "Unknown";
}

// ============================================================
// Session Helpers (stubs — real implementation Day 3-4)
// ============================================================

export async function createSession(
  _firebaseIdToken: string,
  _metadata: ClientMetadata,
): Promise<SessionCreateResponse | null> {
  // TODO Day 3-4: Call POST /rest/v1/sessions with token + metadata
  console.log("[auth-client] createSession stub called");
  return null;
}

export { type ClientMetadata, type SessionCreateResponse };
