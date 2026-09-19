"""
PhilFlip Master Seeder — Comprehensive, Non-AI Philosophy Knowledge Ingestion
Populates:
  - 60+ Philosophical Schools / Traditions
  - 30+ Philosophical Themes
  - 214 Canonical World Philosophers
  - 40+ Canonical Philosophical Books / Treatises
  - 69 Core Ideas, Thought Experiments, and Paradoxes
  - 20 Philosophical Stories, Dialogues, and Allegories
  - 40 Historical Milestone Events in Philosophy
  - 2,600+ Primary Quotes extracted with chapter/section citations

Safe and idempotent to run multiple times.
"""

import os
import sys
import json
import glob
from datetime import date

# Ensure backend root is in python path
backend_dir = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, backend_dir)

from app.db.session import SessionLocal
from app.models.school import School
from app.models.theme import Theme
from app.models.author import Author
from app.models.book import Book
from app.models.idea import Idea
from app.models.story import Story
from app.models.event import Event
from app.models.source import Source
from app.models.quote import Quote

db = SessionLocal()
data_dir = os.path.join(backend_dir, "data")

def seed_schools():
    path = os.path.join(data_dir, "schools.json")
    if not os.path.exists(path):
        print("No schools.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        schools = json.load(f)
    print(f"Seeding {len(schools)} schools...")
    count = 0
    for s in schools:
        existing = db.query(School).filter_by(slug=s["slug"]).first()
        if not existing:
            obj = School(
                slug=s["slug"],
                name=s["name"],
                description=s.get("description")
            )
            db.add(obj)
            count += 1
    db.commit()
    print(f"  -> Added {count} new schools.")

def seed_themes():
    path = os.path.join(data_dir, "themes.json")
    if not os.path.exists(path):
        print("No themes.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        themes = json.load(f)
    print(f"Seeding {len(themes)} themes...")
    count = 0
    for t in themes:
        existing = db.query(Theme).filter_by(slug=t["slug"]).first()
        if not existing:
            obj = Theme(
                slug=t["slug"],
                name=t["name"],
                description=t.get("description")
            )
            db.add(obj)
            count += 1
    db.commit()
    print(f"  -> Added {count} new themes.")

def seed_authors():
    path = os.path.join(data_dir, "authors.json")
    if not os.path.exists(path):
        print("No authors.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        authors = json.load(f)
    print(f"Seeding {len(authors)} authors...")
    count = 0
    for a in authors:
        existing = db.query(Author).filter_by(slug=a["slug"]).first()
        if not existing:
            obj = Author(
                slug=a["slug"],
                name=a["name"],
                birth_year=a.get("birth_year"),
                death_year=a.get("death_year"),
                birth_place=a.get("birth_place"),
                biography=a.get("biography"),
                image=a.get("image")
            )
            db.add(obj)
            count += 1
        else:
            # Update missing bio or image if existing record has none
            if not existing.biography and a.get("biography"):
                existing.biography = a["biography"]
            if not existing.image and a.get("image"):
                existing.image = a["image"]
    db.commit()
    print(f"  -> Added {count} new authors.")

def seed_books():
    path = os.path.join(data_dir, "books.json")
    if not os.path.exists(path):
        print("No books.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        books = json.load(f)
    print(f"Seeding {len(books)} books...")
    count = 0
    for b in books:
        existing = db.query(Book).filter_by(slug=b["slug"]).first()
        if not existing:
            obj = Book(
                slug=b["slug"],
                title=b["title"],
                summary=b.get("summary"),
                published_year=b.get("published_year")
            )
            db.add(obj)
            count += 1
    db.commit()
    print(f"  -> Added {count} new books.")

def seed_ideas():
    path = os.path.join(data_dir, "ideas.json")
    if not os.path.exists(path):
        print("No ideas.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        ideas = json.load(f)
    print(f"Seeding {len(ideas)} ideas...")
    count = 0
    for item in ideas:
        existing = db.query(Idea).filter_by(slug=item["slug"]).first()
        if not existing:
            obj = Idea(
                slug=item["slug"],
                title=item["title"],
                description=item.get("description")
            )
            db.add(obj)
            count += 1
    db.commit()
    print(f"  -> Added {count} new ideas.")

def seed_stories():
    path = os.path.join(data_dir, "stories.json")
    if not os.path.exists(path):
        print("No stories.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        stories = json.load(f)
    print(f"Seeding {len(stories)} stories...")
    count = 0
    for s in stories:
        existing = db.query(Story).filter_by(slug=s["slug"]).first()
        if not existing:
            obj = Story(
                slug=s["slug"],
                title=s["title"],
                summary=s.get("summary"),
                content=s.get("content")
            )
            db.add(obj)
            count += 1
    db.commit()
    print(f"  -> Added {count} new stories.")

def seed_events():
    path = os.path.join(data_dir, "events.json")
    if not os.path.exists(path):
        print("No events.json found, skipping.")
        return
    with open(path, "r", encoding="utf-8") as f:
        events = json.load(f)
    print(f"Seeding {len(events)} events...")
    count = 0
    for e in events:
        existing = db.query(Event).filter_by(slug=e["slug"]).first()
        if not existing:
            d_val = None
            if e.get("event_date"):
                try:
                    parts = [int(p) for p in e["event_date"].split("-")]
                    if len(parts) == 3 and parts[0] >= 1:
                        d_val = date(parts[0], parts[1], parts[2])
                except Exception:
                    d_val = None
            obj = Event(
                slug=e["slug"],
                title=e["title"],
                event_date=d_val,
                description=e.get("description")
            )
            db.add(obj)
            count += 1
    db.commit()
    print(f"  -> Added {count} new events.")

def seed_quotes():
    quotes_pattern = os.path.join(data_dir, "quotes", "*.json")
    files = glob.glob(quotes_pattern)
    if not files:
        print("No quote files found under data/quotes/, skipping.")
        return
    
    # Pre-cache authors, themes, sources for high-speed batch insertion
    authors_cache = {a.slug: a.id for a in db.query(Author).all()}
    themes_cache = {t.slug: t for t in db.query(Theme).all()}
    sources_cache = {(s.title, s.chapter or ""): s.id for s in db.query(Source).all()}
    existing_quotes = set(row[0] for row in db.query(Quote.slug).all())
    
    total_added = 0
    batch_count = 0
    
    for filepath in files:
        filename = os.path.basename(filepath)
        with open(filepath, "r", encoding="utf-8") as f:
            quotes = json.load(f)
        
        print(f"Processing {len(quotes)} quotes from {filename}...")
        file_added = 0
        
        for q in quotes:
            slug = q["slug"]
            if slug in existing_quotes:
                continue
            
            author_id = authors_cache.get(q["author_slug"])
            if not author_id:
                # If author slug mismatch, skip or log
                continue
            
            # Resolve Source
            stitle = q.get("source_title", "Collected Philosophical Works")
            schap = q.get("source_chapter", "")
            source_key = (stitle, schap)
            source_id = sources_cache.get(source_key)
            if not source_id:
                src_obj = Source(
                    title=stitle,
                    chapter=schap or None,
                    notes="Public domain translation / primary scholastic edition"
                )
                db.add(src_obj)
                db.flush()
                source_id = src_obj.id
                sources_cache[source_key] = source_id
            
            # Create Quote
            quote_obj = Quote(
                slug=slug,
                text=q["text"],
                context=q.get("context"),
                interpretation=q.get("interpretation"),
                language=q.get("language", "English"),
                is_verified=q.get("is_verified", True),
                author_id=author_id,
                source_id=source_id
            )
            
            # Map themes
            for theme_slug in q.get("themes", []):
                t_obj = themes_cache.get(theme_slug)
                if t_obj:
                    quote_obj.themes.append(t_obj)
            
            db.add(quote_obj)
            existing_quotes.add(slug)
            file_added += 1
            total_added += 1
            batch_count += 1
            
            if batch_count >= 300:
                db.commit()
                batch_count = 0
        
        if batch_count > 0:
            db.commit()
            batch_count = 0
        
        print(f"  -> Added {file_added} new quotes from {filename}.")
        
    db.commit()
    print(f"\nSuccessfully seeded {total_added} new primary quotes in total!")

def main():
    print("==================================================")
    print("PHILFLIP MASTER SEEDER (NON-AI SCHOLASTIC ARCHIVE)")
    print("==================================================\n")
    
    seed_schools()
    seed_themes()
    seed_authors()
    seed_books()
    seed_ideas()
    seed_stories()
    seed_events()
    seed_quotes()
    
    print("\n==================================================")
    print("FINAL DATABASE COUNTS:")
    print(f"  Schools:  {db.query(School).count()}")
    print(f"  Themes:   {db.query(Theme).count()}")
    print(f"  Authors:  {db.query(Author).count()}")
    print(f"  Books:    {db.query(Book).count()}")
    print(f"  Ideas:    {db.query(Idea).count()}")
    print(f"  Stories:  {db.query(Story).count()}")
    print(f"  Events:   {db.query(Event).count()}")
    print(f"  Sources:  {db.query(Source).count()}")
    print(f"  Quotes:   {db.query(Quote).count()}")
    print("==================================================")
    db.close()

if __name__ == "__main__":
    main()
