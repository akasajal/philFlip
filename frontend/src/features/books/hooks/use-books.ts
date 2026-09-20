"use client";

import { keepPreviousData, useQuery } from "@tanstack/react-query";

import { getBook, getBooks } from "@/features/books/api/books-api";
import { booksQueryKeys } from "@/features/books/api/query-keys";

const PAGE_SIZE = 12;

export function useBooks(page: number) {
  return useQuery({
    queryKey: booksQueryKeys.list(page, PAGE_SIZE),
    queryFn: () => getBooks({ page, size: PAGE_SIZE }),
    placeholderData: keepPreviousData,
  });
}

export function useBook(slug: string) {
  return useQuery({
    queryKey: booksQueryKeys.detail(slug),
    queryFn: () => getBook(slug),
  });
}

export function useAuthorBooks(authorSlug: string) {
  return useQuery({
    queryKey: ["books", "by-author", authorSlug],
    queryFn: () => getBooks({ author: authorSlug, size: 50 }),
    enabled: Boolean(authorSlug),
  });
}

