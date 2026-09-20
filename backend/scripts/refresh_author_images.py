import json
import os
import sys
import time
import urllib.parse
import urllib.request

import ssl

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from app.db.session import SessionLocal
from app.models.author import Author

def refresh_all_author_images():
    db = SessionLocal()
    authors = db.query(Author).all()
    print(f"Total authors to process: {len(authors)}", flush=True)

    ssl_ctx = ssl.create_default_context()
    headers = {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
    }

    updated_count = 0
    slug_to_image = {}

    # Manual overrides for names that differ from Wikipedia titles
    title_overrides = {
        "thales": "Thales_of_Miletus",
        "anaximander": "Anaximander",
        "anaximenes": "Anaximenes_of_Miletus",
        "zeno-of-elea": "Zeno_of_Elea",
        "zeno-of-citium": "Zeno_of_Citium",
        "seneca": "Seneca_the_Younger",
        "diogenes": "Diogenes_of_Sinope",
        "cato-the-younger": "Cato_the_Younger",
        "hypatia": "Hypatia",
        "pseudo-dionysius": "Pseudo-Dionysius_the_Areopagite",
        "al-kindi": "Al-Kindi",
        "al-farabi": "Al-Farabi",
        "avicenna": "Avicenna",
        "al-ghazali": "Al-Ghazali",
        "averroes": "Averroes",
        "maimonides": "Maimonides",
        "shankara": "Adi_Shankara",
        "nagarjuna": "Nagarjuna",
        "gautama-buddha": "The_Buddha",
        "zhuangzi": "Zhuang_Zhou",
        "laozi": "Laozi",
        "confucius": "Confucius",
        "mencius": "Mencius",
        "sun-tzu": "Sun_Tzu",
    }

    for i, a in enumerate(authors):
        wiki_title = title_overrides.get(a.slug, a.name.replace(" ", "_"))
        url = f"https://en.wikipedia.org/api/rest_v1/page/summary/{urllib.parse.quote(wiki_title)}"
        req = urllib.request.Request(url, headers=headers)

        try:
            res = urllib.request.urlopen(req, context=ssl_ctx, timeout=4)
            data = json.loads(res.read())
            thumb = data.get("thumbnail", {}).get("source")
            if thumb:
                a.image = thumb
                slug_to_image[a.slug] = thumb
                updated_count += 1
                print(f"[{i+1}/{len(authors)}] OK: {a.name}", flush=True)
            else:
                # If current author already has an image with /440px-, convert to /500px-
                if a.image and "/440px-" in a.image:
                    a.image = a.image.replace("/440px-", "/500px-")
                    slug_to_image[a.slug] = a.image
                    updated_count += 1
                    print(f"[{i+1}/{len(authors)}] Converted /440px- -> /500px-: {a.name}", flush=True)
                else:
                    print(f"[{i+1}/{len(authors)}] No thumb: {a.name}", flush=True)
        except Exception as e:
            # If current author already has an image with /440px-, convert to /500px-
            if a.image and "/440px-" in a.image:
                a.image = a.image.replace("/440px-", "/500px-")
                slug_to_image[a.slug] = a.image
                updated_count += 1
                print(f"[{i+1}/{len(authors)}] Converted fallback: {a.name}", flush=True)
            else:
                print(f"[{i+1}/{len(authors)}] Error for {a.name}: {e}", flush=True)

        time.sleep(0.04)

    db.commit()
    print(f"Database updated! Total authors with images: {updated_count}", flush=True)

    # Also update authors.json
    json_path = os.path.join(os.path.dirname(__file__), "..", "data", "authors.json")
    if os.path.exists(json_path):
        with open(json_path, "r", encoding="utf-8") as f:
            authors_data = json.load(f)

        for item in authors_data:
            slug = item.get("slug")
            if slug in slug_to_image:
                item["image"] = slug_to_image[slug]
            elif item.get("image") and "/440px-" in item["image"]:
                item["image"] = item["image"].replace("/440px-", "/500px-")

        with open(json_path, "w", encoding="utf-8") as f:
            json.dump(authors_data, f, indent=2, ensure_ascii=False)
        print("Updated backend/data/authors.json!")

if __name__ == "__main__":
    refresh_all_author_images()
