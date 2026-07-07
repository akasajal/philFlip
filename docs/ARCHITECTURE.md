# PhilFlip — Architecture

> Version 1.0

---

# Vision

PhilFlip is a knowledge platform dedicated to philosophy, wisdom, literature, history, and interconnected ideas.

The application is built around relationships rather than isolated pieces of content.

Everything should connect.

---

# Design Principles

* Relationships over repetition
* Modular architecture
* Feature-oriented development
* Clean separation of concerns
* API-first backend
* Responsive frontend
* Easily expandable

---

# High-Level Architecture

```
Browser
    │
    ▼
Next.js Frontend
    │
    ▼
FastAPI Backend
    │
    ▼
PostgreSQL Database
```

Static assets, images, and future uploads remain independent of the core data model.

---

# Frontend

## Responsibilities

* Rendering UI
* Navigation
* Search interface
* Theme handling
* State management
* API communication

The frontend should never contain business logic.

---

# Backend

## Responsibilities

* API
* Authentication (future)
* Validation
* Database access
* Search
* Recommendation logic
* Content relationships

The backend owns all business rules.

---

# Database

The database is the heart of PhilFlip.

Instead of storing disconnected records, every entity should be able to reference related entities.

Example:

Quote

↓

Author

↓

School

↓

Ideas

↓

Themes

↓

Books

↓

Stories

↓

Historical Events

---

# Core Entities

## Author

Represents philosophers, writers, historians, scientists, poets, and notable thinkers.

---

## Quote

A single quotation with context and references.

---

## Idea

A philosophical concept.

Examples:

* Free Will
* Nihilism
* Courage
* Justice

---

## School

Examples:

* Stoicism
* Cynicism
* Existentialism

---

## Theme

Broad topics.

Examples:

* Love
* Fear
* Death
* Happiness
* Purpose

---

## Story

Historical or philosophical anecdotes.

Example:

Alexander meeting Diogenes.

---

## Book

Original works or influential texts.

---

## Event

Historical moments connected to philosophy or ideas.

---

# Relationship Philosophy

Nothing should exist in isolation.

Example:

Author

↓

Quotes

↓

Themes

↓

Ideas

↓

Books

↓

Stories

↓

Events

↓

Other Authors

Every page should naturally lead to another page.

---

# API Design

REST-based.

```
/authors

/quotes

/themes

/ideas

/schools

/books

/stories

/search
```

Resources should expose relationships rather than requiring multiple requests to discover connected information.

---

# Search

Version 1

* Keyword search
* Title search
* Author search
* Theme search

Future

* Full-text search
* Semantic search
* Natural language search

---

# Project Structure

```
philflip/

├── frontend/
│
├── backend/
│
├── docs/
│
├── database/
│
├── scripts/
│
└── assets/
```

Each application should remain independently runnable.

---

# Scalability

The architecture should support future additions without major restructuring.

Potential additions include:

* User accounts
* Collections
* AI assistant
* Interactive graph
* Reading plans
* Community annotations

These features should extend existing models rather than replace them.

---

# Guiding Principle

PhilFlip is not a quote website.

It is a connected knowledge graph presented through a clean and enjoyable reading experience.
