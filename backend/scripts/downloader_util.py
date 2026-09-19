import urllib.request
import re
import os
import json
import time

quotes_dir = os.path.join(os.path.dirname(__file__), "..", "data", "quotes")
os.makedirs(quotes_dir, exist_ok=True)

def download_text(url: str) -> str:
    """Download plain text cleanly using chunked buffer reading to prevent IncompleteRead."""
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)"})
    chunks = []
    with urllib.request.urlopen(req, timeout=30) as resp:
        while True:
            chunk = resp.read(65536)
            if not chunk:
                break
            chunks.append(chunk)
    raw = b"".join(chunks)
    return raw.decode("utf-8", errors="ignore")

print("Downloader utility ready.")
