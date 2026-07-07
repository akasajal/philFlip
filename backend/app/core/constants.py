DEFAULT_SEARCH_LIMIT = 10
MAX_SEARCH_LIMIT = 50
DEFAULT_PAGE_SIZE = 20
MAX_PAGE_SIZE = 100
QUOTE_SORT_FIELDS = (
    "created_at",
    "updated_at",
    "author",
    "random",
)
RELATED_QUOTES_LIMIT = 10
RELATED_QUOTE_WEIGHTS = {
    "shared_theme": 5,
    "same_author": 3,
    "same_source": 2,
    "shared_idea": 4,
}
