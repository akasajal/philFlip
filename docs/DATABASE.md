# PhilFlip Database Design

> Version 1.0

---

# Purpose

The database is the foundation of PhilFlip.

Every piece of content should exist once and connect naturally to related content. PhilFlip is designed as a **knowledge graph**, not a collection of isolated pages.

---

# Design Principles

- Normalize data whenever practical.
- Avoid duplicate information.
- Relationships are first-class citizens.
- Every entity should be expandable.
- Every major entity has its own page.

---

# Core Entities

## Author

Represents philosophers, writers, scientists, poets, historians, and notable thinkers.

### Fields

- id
- slug
- name
- birth_year
- death_year
- birth_place
- biography
- image
- created_at
- updated_at

---

## Quote

Stores individual quotations.

### Fields

- id
- slug
- text
- context
- interpretation
- language
- is_verified
- author_id
- source_id
- created_at
- updated_at

---

## School

Represents philosophical schools or traditions.

Examples

- Stoicism
- Cynicism
- Existentialism
- Taoism

### Fields

- id
- slug
- name
- description
- created_at
- updated_at

---

## Idea

Represents philosophical concepts.

Examples

- Free Will
- Virtue
- Nihilism
- Courage
- Meaning

### Fields

- id
- slug
- title
- description
- created_at
- updated_at

---

## Theme

Represents broad topics shared across multiple entities.

Examples

- Fear
- Love
- Death
- Hope
- Happiness
- Wisdom

### Fields

- id
- slug
- name
- description
- created_at
- updated_at

---

## Book

Represents books and original philosophical works.

Examples

- Meditations
- Republic
- Beyond Good and Evil

### Fields

- id
- slug
- title
- summary
- published_year
- created_at
- updated_at

---

## Story

Historical anecdotes and philosophical stories.

Examples

- Alexander Meets Diogenes
- Death of Socrates
- Sword of Damocles

### Fields

- id
- slug
- title
- summary
- content
- created_at
- updated_at

---

## Event

Historical events connected to philosophy.

Examples

- Trial of Socrates
- French Revolution
- Apollo 11

### Fields

- id
- slug
- title
- event_date
- description
- created_at
- updated_at

---

## Source

Represents the original location of a quote.

Examples

- Meditations Book IV
- Republic Book VII
- Nicomachean Ethics

### Fields

- id
- title
- chapter
- section
- publication_year
- notes
- created_at
- updated_at

---

# Relationships

## One-to-Many

Author
→ Quotes

Source
→ Quotes

---

## Many-to-Many

Author ↔ School

Quote ↔ Theme

Quote ↔ Idea

Book ↔ Author

Book ↔ Theme

Book ↔ Idea

Story ↔ Author

Story ↔ Theme

Idea ↔ Theme

Idea ↔ School

Event ↔ Theme

Event ↔ Author

Author ↔ Idea

Author ↔ Theme

---

# Slugs

Every public entity should have a unique slug.

Examples

```
/authors/diogenes

/quotes/stand-out-of-my-sunlight

/books/meditations

/themes/fear

/ideas/absurdism

/stories/alexander-meets-diogenes
```

---

# Metadata

Every major entity includes:

- created_at
- updated_at

Future additions may include:

- created_by
- updated_by
- published_at

---

# Database Rules

## Rule 1

Store information once.

Never duplicate author information inside quotes.

---

## Rule 2

Use IDs for relationships.

```
Quote
    author_id

Book
    author_id
```

Never store names where IDs should exist.

---

## Rule 3

Everything should be linkable.

Every page should naturally lead users to related content.

Example:

Diogenes

↓

Quotes

↓

Themes

↓

Ideas

↓

School

↓

Books

↓

Stories

↓

Related Philosophers

---

## Rule 4

Relationships should be expandable.

Adding new content types should not require redesigning existing tables.

---

# Future Entities

These are intentionally postponed until later versions.

- User
- Collection
- Bookmark
- Note
- Reading List
- Annotation
- Quiz
- Reading Progress
- AI Recommendation
- Daily Reflection

---

# Guiding Principle

PhilFlip is not a quote database.

It is a connected knowledge system where every philosopher, quote, book, story, theme, and idea forms part of a larger network of wisdom.