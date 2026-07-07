import type { z } from "zod";

import type { authorSchema } from "@/features/authors/api/authors-api";

export type Author = z.infer<typeof authorSchema>;
