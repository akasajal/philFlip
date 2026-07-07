import type { z } from "zod";

import type { themeSchema } from "@/features/themes/api/themes-api";

export type Theme = z.infer<typeof themeSchema>;
