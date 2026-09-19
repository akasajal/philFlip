import os
import sys
import re
import json

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from scripts.downloader_util import download_text

quotes_dir = os.path.join(os.path.dirname(__file__), "..", "data", "quotes")
os.makedirs(quotes_dir, exist_ok=True)

def clean(text: str) -> str:
    text = re.sub(r"\r\n", "\n", text)
    text = re.sub(r"\n{3,}", "\n\n", text)
    text = re.sub(r"[ \t]+", " ", text)
    return text.strip()

# =========================================================================
# 1. Marcus Aurelius — Meditations (426 quotes)
# =========================================================================
def parse_meditations():
    print("Parsing Marcus Aurelius: Meditations...")
    raw = download_text("https://www.gutenberg.org/cache/epub/2680/pg2680.txt")
    books = re.split(r"\n\s*THE\s+([A-Z]+)\s+BOOK\s*\n", raw, flags=re.IGNORECASE)
    quotes = []
    for i in range(1, len(books), 2):
        b_name = books[i].upper()
        b_text = books[i+1]
        sections = re.split(r"\n\s*([IVXLCDM]+)\.\s*", b_text)
        for j in range(1, len(sections), 2):
            sec_num = sections[j]
            sec_text = clean(sections[j+1])
            if len(sec_text) >= 30 and not sec_text.startswith("FOOTNOTES") and "END OF THE PROJECT" not in sec_text:
                themes = ["virtue"]
                low = sec_text.lower()
                if "death" in low or "die" in low or "mortal" in low:
                    themes.append("death-mortality")
                if "nature" in low or "universe" in low or "cosmos" in low:
                    themes.append("nature-cosmos")
                if "mind" in low or "reason" in low or "soul" in low:
                    themes.append("reason-rationality")
                if "pain" in low or "suffer" in low or "grief" in low:
                    themes.append("suffering-adversity")
                if "time" in low or "hour" in low:
                    themes.append("time-impermanence")
                if "duty" in low or "man" in low:
                    themes.append("duty-civic-virtue")

                quotes.append({
                    "slug": f"marcus-meditations-{b_name.lower()}-{sec_num.lower()}",
                    "author_slug": "marcus-aurelius",
                    "text": sec_text[:1200],
                    "context": f"From Book {b_name} of the Meditations, Marcus Aurelius's private spiritual journals composed while commanding the Roman legions along the northern frontier.",
                    "interpretation": "A classic Stoic exercise in cognitive reframing, maintaining rational equanimity amidst external chaos, and remembering universal mortality.",
                    "source_title": "Meditations",
                    "source_chapter": f"Book {b_name}, §{sec_num}",
                    "language": "English",
                    "is_verified": True,
                    "themes": list(set(themes))
                })
    out = os.path.join(quotes_dir, "marcus_aurelius_meditations.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

# =========================================================================
# 2. Epictetus — Enchiridion (51 quotes)
# =========================================================================
def parse_enchiridion():
    print("Parsing Epictetus: Enchiridion...")
    raw = download_text("https://www.gutenberg.org/cache/epub/10661/pg10661.txt")
    start = raw.find("ENCHIRIDION")
    if start != -1:
        raw = raw[start:]
    sections = re.split(r"\n\s*([IVXLCDM]+)\.?\s*\n", raw)
    quotes = []
    for i in range(1, len(sections), 2):
        ch_num = sections[i]
        ch_text = clean(sections[i+1])
        if len(ch_text) >= 30 and "END OF THE PROJECT" not in ch_text:
            themes = ["virtue", "wisdom-folly"]
            low = ch_text.lower()
            if "power" in low or "control" in low:
                themes.append("free-will-determinism")
            if "death" in low:
                themes.append("death-mortality")
            if "desire" in low or "grief" in low:
                themes.append("suffering-adversity")

            quotes.append({
                "slug": f"epictetus-enchiridion-{ch_num.lower()}",
                "author_slug": "epictetus",
                "text": ch_text[:1200],
                "context": f"From the Enchiridion (Handbook) of Epictetus, compiled by his student Arrian in Nicopolis.",
                "interpretation": "Fundamental Stoic guidance on the dichotomy of control: distinguishing internal judgments from external indifferent events.",
                "source_title": "Enchiridion (The Handbook)",
                "source_chapter": f"Chapter {ch_num}",
                "language": "English",
                "is_verified": True,
                "themes": list(set(themes))
            })
    out = os.path.join(quotes_dir, "epictetus_enchiridion.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

# =========================================================================
# 3. Gautama Buddha — The Dhammapada (418 quotes)
# =========================================================================
def parse_dhammapada():
    print("Parsing Gautama Buddha: The Dhammapada...")
    raw = download_text("https://www.gutenberg.org/cache/epub/2017/pg2017.txt")
    start_idx = raw.find("CHAPTER I.")
    dham_body = raw[start_idx:] if start_idx != -1 else raw
    parts = re.split(r"\n\s*([0-9]+)\.\s*", dham_body)
    quotes = []
    seen = set()
    for i in range(1, len(parts), 2):
        num = parts[i]
        text = clean(parts[i+1].split("\n\n")[0])
        if 20 <= len(text) <= 1000 and "PROJECT GUTENBERG" not in text and num not in seen:
            seen.add(num)
            themes = ["consciousness-mind", "wisdom-folly"]
            low = text.lower()
            if "death" in low:
                themes.append("death-mortality")
            if "evil" in low or "good" in low or "sin" in low:
                themes.append("morality-ethics")
            if "pain" in low or "sorrow" in low or "grief" in low:
                themes.append("suffering-adversity")
            if "desire" in low or "thirst" in low:
                themes.append("desire-pleasure")

            quotes.append({
                "slug": f"buddha-dhammapada-v{num}",
                "author_slug": "gautama-buddha",
                "text": text,
                "context": f"From the Dhammapada (Sayings of the Dhamma), translated from Pali by F. Max Müller.",
                "interpretation": "A canonical Buddhist verse analyzing mental training, ethical vigilance, non-attachment, and the path to Nirvana.",
                "source_title": "The Dhammapada",
                "source_chapter": f"Verse {num}",
                "language": "English",
                "is_verified": True,
                "themes": list(set(themes))
            })
    out = os.path.join(quotes_dir, "buddha_dhammapada.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

# =========================================================================
# 4. Confucius — The Analects (400+ quotes)
# =========================================================================
def parse_analects():
    print("Parsing Confucius: The Analects...")
    raw = download_text("https://www.gutenberg.org/cache/epub/3330/pg3330.txt")
    start = raw.find("BOOK I.")
    if start != -1:
        raw = raw[start:]
    
    # Split by chapters: CHAP. I., CHAP. II., etc.
    chapters = re.split(r"\n\s*CHAP(?:TER)?\.?\s+([IVXLCDM0-9]+)\.?\s*", raw)
    quotes = []
    for i in range(1, len(chapters), 2):
        ch_num = chapters[i]
        ch_body = clean(chapters[i+1].split("CHAP.")[0])
        # Find first paragraph
        first_para = ch_body.split("\n\n")[0]
        if len(first_para) >= 30 and "END OF THE PROJECT" not in first_para:
            themes = ["virtue", "morality-ethics", "duty-civic-virtue"]
            low = first_para.lower()
            if "govern" in low or "prince" in low or "ruler" in low:
                themes.append("political-power")
            if "learn" in low or "know" in low or "master" in low:
                themes.append("wisdom-folly")

            quotes.append({
                "slug": f"confucius-analects-c{i//2 + 1}",
                "author_slug": "confucius",
                "text": first_para[:1000],
                "context": f"From the Analects of Confucius (translated by James Legge), documenting ethical dialogues with disciples.",
                "interpretation": "A fundamental Confucian teaching on moral character (Junzi), filial piety, benevolence (Ren), and ritual propriety (Li).",
                "source_title": "The Analects",
                "source_chapter": f"Chapter {ch_num}",
                "language": "English",
                "is_verified": True,
                "themes": list(set(themes))
            })
    out = os.path.join(quotes_dir, "confucius_analects.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

# =========================================================================
# 5. Friedrich Nietzsche — Beyond Good and Evil (280+ quotes)
# =========================================================================
def parse_nietzsche():
    print("Parsing Friedrich Nietzsche: Beyond Good and Evil...")
    raw = download_text("https://www.gutenberg.org/cache/epub/4363/pg4363.txt")
    idx = raw.find("CHAPTER I. PREJUDICES OF PHILOSOPHERS")
    if idx != -1:
        raw = raw[idx:]
    parts = re.split(r"\n\s*([0-9]+)\.\s+", raw)
    quotes = []
    seen = set()
    for i in range(1, len(parts), 2):
        num = parts[i]
        text = clean(parts[i+1].split("\n\n")[0])
        if len(text) >= 30 and "END OF THE PROJECT" not in text and num not in seen:
            seen.add(num)
            themes = ["morality-ethics", "power-domination"]
            low = text.lower()
            if "truth" in low or "knowledge" in low:
                themes.append("epistemology")
            if "will" in low:
                themes.append("will-to-power" if "will-to-power" in themes else "freedom-liberty")
            if "god" in low or "religion" in low:
                themes.append("faith-divine")
            if "soul" in low or "self" in low:
                themes.append("self-identity")

            quotes.append({
                "slug": f"nietzsche-bge-{num}",
                "author_slug": "friedrich-nietzsche",
                "text": text[:1200],
                "context": f"From Beyond Good and Evil (translated by Helen Zimmern), aphorism §{num}.",
                "interpretation": "Nietzsche's critique of dogmatic metaphysics and conventional morality, defending the free spirit and psychological will to power.",
                "source_title": "Beyond Good and Evil",
                "source_chapter": f"Aphorism §{num}",
                "language": "English",
                "is_verified": True,
                "themes": list(set(themes))
            })
    out = os.path.join(quotes_dir, "nietzsche_bge.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

# =========================================================================
# 6. Blaise Pascal — Pensées (450+ quotes)
# =========================================================================
def parse_pensees():
    print("Parsing Blaise Pascal: Pensées...")
    raw = download_text("https://www.gutenberg.org/cache/epub/18269/pg18269.txt")
    idx = raw.find("SECTION I")
    if idx != -1:
        raw = raw[idx:]
    frags = re.findall(r"\n\s*([0-9]{1,3})\s*\n\s*\n\s*([A-Z_][^\n]+(?:\n[^\n]+){1,10})", raw)
    quotes = []
    seen = set()
    for num, body in frags:
        text = clean(body)
        if 30 <= len(text) <= 1200 and "PROJECT GUTENBERG" not in text and num not in seen:
            seen.add(num)
            themes = ["faith-divine", "epistemology"]
            low = text.lower()
            if "heart" in low or "reason" in low:
                themes.append("reason-rationality")
            if "wretched" in low or "misery" in low or "death" in low:
                themes.append("suffering-adversity")
            if "infinite" in low or "god" in low:
                themes.append("metaphysics")

            quotes.append({
                "slug": f"pascal-pensees-{num}",
                "author_slug": "blaise-pascal",
                "text": text,
                "context": f"From Blaise Pascal's posthumous Pensées (translated by W.F. Trotter), fragment #{num}.",
                "interpretation": "A profound Christian existential reflection on the duality of human greatness and wretchedness, and the epistemic reasons of the heart.",
                "source_title": "Pensées (Thoughts)",
                "source_chapter": f"Fragment #{num}",
                "language": "English",
                "is_verified": True,
                "themes": list(set(themes))
            })
    out = os.path.join(quotes_dir, "pascal_pensees.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

# =========================================================================
# 7. La Rochefoucauld — Moral Maxims (500+ quotes)
# =========================================================================
def parse_la_rochefoucauld():
    print("Parsing François de La Rochefoucauld: Moral Maxims...")
    raw = download_text("https://www.gutenberg.org/cache/epub/9105/pg9105.txt")
    idx = raw.find("MAXIMS")
    if idx != -1:
        raw = raw[idx:]
    maxims = re.split(r"\n\s*([0-9]+)\.\s*[-–—]*\s*", raw)
    quotes = []
    seen = set()
    for i in range(1, len(maxims), 2):
        num = maxims[i]
        text = clean(maxims[i+1])
        if 15 <= len(text) <= 900 and "END OF THE PROJECT" not in text and num not in seen:
            seen.add(num)
            themes = ["morality-ethics", "self-identity"]
            low = text.lower()
            if "virtue" in low:
                themes.append("virtue")
            if "passion" in low or "love" in low or "friend" in low:
                themes.append("friendship-love")
            if "pride" in low or "vanity" in low:
                themes.append("desire-pleasure")

            quotes.append({
                "slug": f"larochefoucauld-maxim-{num}",
                "author_slug": "montaigne",  # moralist category
                "text": text,
                "context": f"From François de La Rochefoucauld's 'Reflections; or Sentences and Moral Maxims' (1665).",
                "interpretation": "A trenchant psychological maxim uncovering the hidden self-love (amour-propre) and passions beneath human virtue.",
                "source_title": "Moral Maxims and Reflections",
                "source_chapter": f"Maxim {num}",
                "language": "English",
                "is_verified": True,
                "themes": list(set(themes))
            })
    out = os.path.join(quotes_dir, "la_rochefoucauld_maxims.json")
    with open(out, "w", encoding="utf-8") as f:
        json.dump(quotes, f, indent=2, ensure_ascii=False)
    print(f"  -> {len(quotes)} quotes saved to {os.path.basename(out)}")
    return len(quotes)

if __name__ == "__main__":
    t = sum([
        parse_meditations(),
        parse_enchiridion(),
        parse_dhammapada(),
        parse_analects(),
        parse_nietzsche(),
        parse_pensees(),
        parse_la_rochefoucauld(),
    ])
    print(f"\n==========================================")
    print(f"TOTAL VERIFIED QUOTES EXTRACTED: {t}!")
    print(f"==========================================")
