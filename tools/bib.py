#!/usr/bin/env python3
"""Merge the working .bib files into refs/book.bib, keeping only the entries the chapters cite.

  python3 -I tools/bib.py SRC_DIR

Prints the keys that are cited and have no entry, and the notes that speak of the working
documents instead of the book.
"""
import re, sys, glob, os, unicodedata
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
entries = {}
for f in sorted(glob.glob(os.path.join(sys.argv[1], "*.bib")), key=lambda f: (os.path.basename(f) != "own.bib", f)):
    s = open(f, encoding="utf-8").read()
    for part in re.split(r"(?m)^(?=@\w+\{)", s)[1:]:
        key = re.match(r"@\w+\{([^,]+),", part).group(1).strip()
        entries.setdefault(key, re.sub(r"(?m)^%.*\n?", "", part).rstrip())
# A note tells the reader what a work shows. Sentences that say where the working documents
# use it are dropped, unless nothing else would be left.
INTERNAL = re.compile(r"本章|支线|第 ?\d+ ?章|序和第|时间线|结语用|第\d章")
def note(m):
    parts = [p for p in re.findall(r"[^。]*。|[^。]+$", m.group(2)) if p.strip()]
    keep = [p for p in parts if not INTERNAL.search(p)]
    return m.group(1) + "".join(keep or parts) + m.group(3)
for k in entries: entries[k] = re.sub(r"(about\s*=\s*\{)(.*?)(\}\s*,?\s*\}\s*)$", note, entries[k] + "\n", flags=re.S).rstrip()
# The site prints the fields as they stand, so accents written for TeX become the letters.
MARKS = {"'": "\u0301", "`": "\u0300", '"': "\u0308", "^": "\u0302", "~": "\u0303", "c": "\u0327", "v": "\u030c"}
def letters(t):
    t = t.replace("\\textsubscript{2}", "₂").replace("{\\l}", "ł").replace("\\l{}", "ł").replace("\\&", "&").replace("\\%", "%")
    mark = lambda m: unicodedata.normalize("NFC", m.group(2) + MARKS[m.group(1)])
    M = r"\\(['`\"^~]|[cv](?=[\s{]))\s*"
    for shape in (r"\{" + M + r"\{\\?([A-Za-z])\}\}", r"\{" + M + r"\\?([A-Za-z])\}", M + r"\{\\?([A-Za-z])\}", M + r"([A-Za-z])"):
        t = re.sub(shape, mark, t)
    return t.replace("$\\omega$", "ω")
for k in entries: entries[k] = letters(entries[k])
used = set()
for f in glob.glob(os.path.join(root, "zh", "**", "*.md"), recursive=True):
    for b in re.findall(r"\[(@[^\]]+)\]", open(f, encoding="utf-8").read()):
        used |= set(re.findall(r"@([A-Za-z0-9_:]+)(?![\w-])", b))
used = {u for u in used if u not in ("sec", "fig", "tbl", "eq")}
missing = sorted(used - set(entries))
with open(os.path.join(root, "refs", "book.bib"), "w", encoding="utf-8") as out:
    for k in sorted(used & set(entries)): out.write(entries[k] + "\n\n")
print("missing", len(missing), missing)
for k in sorted(used & set(entries)):
    m = re.search(r"about\s*=\s*\{(.*?)\}\s*,?\s*\n?\}?\s*$", entries[k], re.S)
    a = m.group(1) if m else ""
    if not a: print("no note:", k)
    elif re.search(r"本章|支线|第 ?\d+ 章|没有读|摘要|草稿", a): print(f"{k}: {a}")
print("cited", len(used), "entries", len(entries))
