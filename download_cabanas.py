import re
import os
import urllib.request
import urllib.parse
import sys

BASE = "https://aventurarinconecolodge.com"
CABANAS = [
    "barrancoli", "bobo", "ciguita", "colibri",
    "cuyaya", "lechuza", "rolita", "tortola",
]
OUT = os.path.join(os.getcwd(), "assets", "foto-cabanas")
HEADERS = {"User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"}

SKIP_KEYWORDS = ("logo", "icon", "svg", "icon-", "menu", "arrow", "social", "whatsapp", "facebook", "instagram")
IMG_EXTS = (".jpg", ".jpeg", ".png", ".webp", ".avif")

os.makedirs(OUT, exist_ok=True)

def fetch(url):
    req = urllib.request.Request(url, headers=HEADERS)
    with urllib.request.urlopen(req, timeout=60) as r:
        return r.read().decode("utf-8", errors="replace")

def is_skip(src):
    low = src.lower()
    return any(k in low for k in SKIP_KEYWORDS) or not any(ext in low for ext in IMG_EXTS)

def abs_url(src, page_url):
    return urllib.parse.urljoin(page_url, src)

total = 0
for cab in CABANAS:
    page_url = f"{BASE}/{cab}/"
    print(f"== {cab} ==")
    try:
        html = fetch(page_url)
    except Exception as e:
        print(f"  ERRO ao baixar pagina: {e}")
        continue

    # src e data-src (lazy load)
    srcs = re.findall(r'(?:src|data-src)=["\']([^"\']+)', html)
    # tambem captura em style="background-image:url(...)"
    bg = re.findall(r'url\(["\']?([^"\'()]+)["\']?\)', html)

    dest = os.path.join(OUT, cab)
    os.makedirs(dest, exist_ok=True)

    seen = set()
    n = 0
    for src in list(srcs) + list(bg):
        if is_skip(src) or src in seen:
            continue
        seen.add(src)
        url = abs_url(src, page_url)
        # remove query string para nome do arquivo
        name = os.path.basename(urllib.parse.urlsplit(url).path)
        if not name or "." not in name:
            name = f"img{n}.jpg"
        # evita colisao de nome
        base, ext = os.path.splitext(name)
        candidate = name
        i = 1
        while candidate in [f for f in os.listdir(dest)]:
            candidate = f"{base}_{i}{ext}"
            i += 1
        path = os.path.join(dest, candidate)
        try:
            req = urllib.request.Request(url, headers=HEADERS)
            with urllib.request.urlopen(req, timeout=60) as r, open(path, "wb") as f:
                f.write(r.read())
            n += 1
            total += 1
            print(f"  OK {candidate}")
        except Exception as e:
            print(f"  FALHA {url}: {e}")
    print(f"  -> {n} fotos salvas em {dest}")

print(f"\nTotal: {total} fotos em {OUT}")
