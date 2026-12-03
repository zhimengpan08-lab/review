from __future__ import annotations

import argparse
import json
import re
from pathlib import Path

from pypdf import PdfReader
from pptx import Presentation


def clean(text: str) -> str:
    text = re.sub(r"\(cid:\d+\)", "", text)
    lines = [re.sub(r"\s+", " ", line).strip() for line in text.splitlines()]
    return "\n".join(line for line in lines if line)


def lecture_slug(path: Path, index: int) -> str:
    match = re.search(r"Lecture\s+(\d+)", path.name, re.I)
    number = int(match.group(1)) if match else index
    suffix = "-part-1" if "PART 1" in path.name.upper() else ""
    return f"lecture-{number:02d}{suffix}"


def extract_pdf(source: Path, pages_dir: Path) -> int:
    reader = PdfReader(source)
    for number, page in enumerate(reader.pages, 1):
        text = clean(page.extract_text() or "")
        content = f"Source: {source.name}\nPage: {number}\n\n{text}\n"
        (pages_dir / f"page_{number:04d}.txt").write_text(content, encoding="utf-8")
    return len(reader.pages)


def shape_text(shape) -> list[str]:
    chunks: list[str] = []
    if hasattr(shape, "text") and shape.text:
        chunks.append(shape.text)
    if getattr(shape, "has_table", False):
        for row in shape.table.rows:
            chunks.append(" | ".join(cell.text for cell in row.cells))
    if shape.shape_type == 6:  # GROUP
        for child in shape.shapes:
            chunks.extend(shape_text(child))
    return chunks


def extract_pptx(source: Path, pages_dir: Path) -> int:
    presentation = Presentation(source)
    for number, slide in enumerate(presentation.slides, 1):
        chunks: list[str] = []
        for shape in slide.shapes:
            chunks.extend(shape_text(shape))
        if slide.has_notes_slide:
            notes = slide.notes_slide.notes_text_frame.text
            if notes and notes.strip() not in {"Slide image", "Presentation Notes"}:
                chunks.append("Notes: " + notes)
        text = clean("\n".join(chunks))
        content = f"Source: {source.name}\nSlide: {number}\n\n{text}\n"
        (pages_dir / f"page_{number:04d}.txt").write_text(content, encoding="utf-8")
    return len(presentation.slides)


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract CPS2232 slides into searchable page files.")
    parser.add_argument("source", type=Path)
    parser.add_argument("output", type=Path)
    args = parser.parse_args()

    files = sorted(
        [*args.source.glob("*.pdf"), *args.source.glob("*.pptx")],
        key=lambda path: (
            int(re.search(r"Lecture\s+(\d+)", path.name, re.I).group(1)),
            "PART 1" not in path.name.upper(),
            path.name.lower(),
        ),
    )
    if not files:
        raise SystemExit("No PDF or PPTX files found.")

    args.output.mkdir(parents=True, exist_ok=True)
    manifest = []
    for index, source in enumerate(files, 1):
        slug = lecture_slug(source, index)
        extracted_dir = args.output / slug
        pages_dir = extracted_dir / "pages"
        pages_dir.mkdir(parents=True, exist_ok=True)
        count = extract_pdf(source, pages_dir) if source.suffix.lower() == ".pdf" else extract_pptx(source, pages_dir)
        manifest.append({
            "id": slug,
            "file": source.name,
            "format": source.suffix.lower(),
            "pages": count,
            "directory": slug,
        })
        print(f"{slug}: {count} pages <- {source.name}")

    (args.output / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8"
    )
    print(f"Extracted {len(files)} files to {args.output}")


if __name__ == "__main__":
    main()
