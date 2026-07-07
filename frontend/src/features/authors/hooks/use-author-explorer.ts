"use client";

import { useState } from "react";

import { useAuthors } from "@/features/authors/hooks/use-authors";

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 12;

export function useAuthorExplorer() {
  const [page, setPage] = useState(DEFAULT_PAGE);

  const query = useAuthors({
    page,
    size: DEFAULT_PAGE_SIZE,
  });

  return {
    page,
    query,
    setPage,
  };
}
