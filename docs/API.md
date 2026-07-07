# PhilFlip API

> Version 1.0

Base URL

```
/api/v1
```

---

# Response Format

## Success

```json
{
    "success": true,
    "data": {}
}
```

## Error

```json
{
    "success": false,
    "message": "Resource not found."
}
```

---

# Health

## GET /

Returns API status.

Response

```json
{
    "message": "Welcome to PhilFlip API"
}
```

---

# Authors

## GET /authors

Returns all authors.

---

## GET /authors/{slug}

Returns a single author.

---

## GET /authors/{slug}/quotes

Returns all quotes from an author.

---

## GET /authors/{slug}/books

Returns books written by the author.

---

## GET /authors/{slug}/stories

Returns related stories.

---

# Quotes

## GET /quotes

Returns paginated quotes.

Query Parameters

- page
- limit
- search
- theme
- author

---

## GET /quotes/{slug}

Returns a single quote.

---

## GET /quotes/random

Returns a random quote.

---

## GET /quotes/today

Returns the daily featured quote.

---

# Ideas

## GET /ideas

Returns all ideas.

---

## GET /ideas/{slug}

Returns a single philosophical idea.

---

# Themes

## GET /themes

Returns all themes.

---

## GET /themes/{slug}

Returns theme details.

---

## GET /themes/{slug}/quotes

Returns quotes under a theme.

---

# Schools

## GET /schools

Returns all philosophical schools.

---

## GET /schools/{slug}

Returns school details.

---

# Books

## GET /books

Returns all books.

---

## GET /books/{slug}

Returns one book.

---

# Stories

## GET /stories

Returns all stories.

---

## GET /stories/{slug}

Returns one story.

---

# Events

## GET /events

Returns all historical events.

---

## GET /events/{slug}

Returns one event.

---

# Search

## GET /search

Query Parameters

- q

Example

```
/search?q=fear
```

Returns

- Quotes
- Authors
- Books
- Themes
- Ideas
- Stories

---

# Future Endpoints

Authentication

```
POST /auth/login

POST /auth/register

POST /auth/logout
```

Bookmarks

```
GET /bookmarks

POST /bookmarks

DELETE /bookmarks/{id}
```

Collections

```
GET /collections

POST /collections
```

Notes

```
GET /notes

POST /notes
```

Admin

```
POST /admin/import

POST /admin/seed
```

---

# API Versioning

Current Version

```
/api/v1
```

Future versions

```
/api/v2
```

Older versions should remain supported whenever practical.