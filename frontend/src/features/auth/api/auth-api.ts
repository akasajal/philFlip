import { z } from "zod";

import { apiClient } from "@/services/api/client";

// ------------------------------------------------------------------
// Schemas
// ------------------------------------------------------------------

export const userSchema = z.object({
  id: z.number(),
  email: z.string(),
  display_name: z.string().nullable(),
});

export const tokenResponseSchema = z.object({
  access_token: z.string(),
  token_type: z.string(),
  user: userSchema,
});

export const bookmarkSchema = z.object({
  id: z.number(),
  quote_id: z.number(),
  created_at: z.string(),
});

// ------------------------------------------------------------------
// Types
// ------------------------------------------------------------------

export type User = z.infer<typeof userSchema>;
export type TokenResponse = z.infer<typeof tokenResponseSchema>;
export type Bookmark = z.infer<typeof bookmarkSchema>;

export type RegisterPayload = {
  email: string;
  password: string;
  display_name?: string;
};

export type LoginPayload = {
  email: string;
  password: string;
};

// ------------------------------------------------------------------
// API functions
// ------------------------------------------------------------------

export async function register(payload: RegisterPayload): Promise<TokenResponse> {
  const response = await apiClient.post("/auth/register", payload);
  return tokenResponseSchema.parse(response.data);
}

export async function login(payload: LoginPayload): Promise<TokenResponse> {
  const response = await apiClient.post("/auth/login", payload);
  return tokenResponseSchema.parse(response.data);
}

export async function getMe(): Promise<User> {
  const response = await apiClient.get("/auth/me");
  return userSchema.parse(response.data);
}

export async function getBookmarks(): Promise<Bookmark[]> {
  const response = await apiClient.get("/auth/bookmarks");
  return z.array(bookmarkSchema).parse(response.data);
}

export async function addBookmark(quoteId: number): Promise<Bookmark> {
  const response = await apiClient.put(`/auth/bookmarks/${quoteId}`);
  return bookmarkSchema.parse(response.data);
}

export async function removeBookmark(quoteId: number): Promise<void> {
  await apiClient.delete(`/auth/bookmarks/${quoteId}`);
}
