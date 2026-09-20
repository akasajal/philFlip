import { z } from "zod";
import { apiClient } from "@/services/api/client";

export const schoolSchema = z.object({
  id: z.number(),
  slug: z.string(),
  name: z.string(),
  description: z.string().nullable(),
  created_at: z.string(),
  updated_at: z.string(),
});

export type School = z.infer<typeof schoolSchema>;

export const schoolsResponseSchema = z.object({
  items: z.array(schoolSchema),
  pagination: z.object({
    page: z.number(),
    size: z.number(),
    total: z.number(),
    pages: z.number(),
    has_next: z.boolean(),
    has_previous: z.boolean(),
  }),
});

export type SchoolListParams = {
  page?: number;
  size?: number;
};

export async function getSchools(params?: SchoolListParams) {
  const response = await apiClient.get("/schools/", {
    params: {
      page: params?.page ?? 1,
      size: params?.size ?? 100,
    },
  });

  return schoolsResponseSchema.parse(response.data);
}

export async function getSchool(slug: string) {
  const response = await apiClient.get(`/schools/${slug}`);
  return schoolSchema.parse(response.data);
}
