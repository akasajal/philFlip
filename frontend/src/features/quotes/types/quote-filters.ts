export type VerifiedFilterValue = "all" | "true" | "false";

export type QuoteFilterValues = {
  author: string;
  theme: string;
  language: string;
  verified: VerifiedFilterValue;
};
