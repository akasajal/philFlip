import type { z } from "zod";

import type { quoteSchema, quotesResponseSchema } from "@/features/quotes/api/quotes-api";

export type Quote = z.infer<typeof quoteSchema>;
export type QuotesResponse = z.infer<typeof quotesResponseSchema>;
