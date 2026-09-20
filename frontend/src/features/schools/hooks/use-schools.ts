"use client";

import { useQuery } from "@tanstack/react-query";
import { getSchool, getSchools, type SchoolListParams } from "@/features/schools/api/schools-api";

export const schoolQueryKeys = {
  all: ["schools"] as const,
  lists: () => [...schoolQueryKeys.all, "list"] as const,
  list: (params?: SchoolListParams) => [...schoolQueryKeys.lists(), params] as const,
  details: () => [...schoolQueryKeys.all, "detail"] as const,
  detail: (slug: string) => [...schoolQueryKeys.details(), slug] as const,
};

export function useSchools(params?: SchoolListParams) {
  return useQuery({
    queryKey: schoolQueryKeys.list(params),
    queryFn: () => getSchools(params),
  });
}

export function useSchool(slug: string) {
  return useQuery({
    queryKey: schoolQueryKeys.detail(slug),
    queryFn: () => getSchool(slug),
    enabled: Boolean(slug),
  });
}
