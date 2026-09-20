/**
 * Formats a historical year into standard academic BCE/CE notation.
 * Negative numbers are formatted as BCE (e.g. -470 -> "470 BCE").
 * Positive numbers are formatted as CE (e.g. 180 -> "180 CE").
 */
export function formatHistoricalYear(
  year: number | null | undefined,
  fallback = "Unknown",
): string {
  if (year == null) return fallback;
  if (year < 0) return `${Math.abs(year)} BCE`;
  return `${year} CE`;
}

/**
 * Formats a lifespan range (birth and death years) with proper BCE/CE notation.
 * Handles boundary transitions gracefully (e.g. 4 BCE – 65 CE).
 */
export function formatHistoricalLifespan(
  birthYear: number | null | undefined,
  deathYear: number | null | undefined,
): string | null {
  if (birthYear == null && deathYear == null) return null;

  if (birthYear != null && deathYear != null) {
    if (birthYear < 0 && deathYear < 0) {
      return `${Math.abs(birthYear)} – ${Math.abs(deathYear)} BCE`;
    }
    if (birthYear < 0 && deathYear >= 0) {
      return `${Math.abs(birthYear)} BCE – ${deathYear} CE`;
    }
    return `${birthYear} – ${deathYear} CE`;
  }

  if (birthYear != null) {
    return `Born ${formatHistoricalYear(birthYear)}`;
  }

  return `Died ${formatHistoricalYear(deathYear)}`;
}
