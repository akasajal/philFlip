import type { BookmarkedQuote } from "@/features/collections/api/collections-api";
import type { SavedItem } from "@/features/collections/hooks/use-personal-library";

export function generateAnthologyMarkdown(
  quotes: BookmarkedQuote[],
  items: SavedItem[],
): string {
  const dateStr = new Date().toLocaleDateString(undefined, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const books = items.filter((i) => i.type === "book");
  const ideas = items.filter((i) => i.type === "idea");
  const stories = items.filter((i) => i.type === "story");
  const authors = items.filter((i) => i.type === "author");

  const lines: string[] = [
    `# My Philosophical Anthology`,
    `*Curated on PhilFlip • Exported on ${dateStr}*`,
    ``,
    `---`,
    ``,
  ];

  if (quotes.length > 0) {
    lines.push(`## 📜 Meditations & Quotes (${quotes.length})`);
    lines.push(``);
    quotes.forEach((q, idx) => {
      lines.push(`${idx + 1}. > "${q.text}"`);
      lines.push(`   — **${q.author.name}**`);
      lines.push(``);
    });
    lines.push(`---`);
    lines.push(``);
  }

  if (books.length > 0) {
    lines.push(`## 📚 Treatise Reading List (${books.length})`);
    lines.push(``);
    books.forEach((b) => {
      const statusIcon =
        b.status === "completed" ? "[x]" : b.status === "reading" ? "[-]" : "[ ]";
      const statusLabel =
        b.status === "completed"
          ? "Completed"
          : b.status === "reading"
            ? "Reading"
            : "To Read";
      lines.push(
        `- ${statusIcon} **${b.title}**${b.subtitle ? ` — *${b.subtitle}*` : ""} (${statusLabel})`,
      );
    });
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  if (ideas.length > 0) {
    lines.push(`## 💡 Thought Experiments & Paradoxes (${ideas.length})`);
    lines.push(``);
    ideas.forEach((i) => {
      lines.push(
        `- **${i.title}**${i.subtitle ? ` — ${i.subtitle}` : ""}`,
      );
    });
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  if (stories.length > 0) {
    lines.push(`## 📖 Philosophical Parables & Stories (${stories.length})`);
    lines.push(``);
    stories.forEach((s) => {
      lines.push(
        `- **${s.title}**${s.subtitle ? ` — ${s.subtitle}` : ""}`,
      );
    });
    lines.push(``);
    lines.push(`---`);
    lines.push(``);
  }

  if (authors.length > 0) {
    lines.push(`## 🏛️ Starred Thinkers (${authors.length})`);
    lines.push(``);
    authors.forEach((a) => {
      lines.push(
        `- **${a.title}**${a.subtitle ? ` — ${a.subtitle}` : ""}`,
      );
    });
    lines.push(``);
  }

  return lines.join("\n");
}

export function downloadAnthology(quotes: BookmarkedQuote[], items: SavedItem[]) {
  const markdown = generateAnthologyMarkdown(quotes, items);
  const blob = new Blob([markdown], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `PhilFlip-Anthology-${new Date().toISOString().slice(0, 10)}.md`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
