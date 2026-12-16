"""Genera las imágenes de vista previa del CV a partir de public/Raul_Castaneda_CV.pdf.

Úsalo cada vez que reemplaces el PDF:
    python scripts/cv-preview.py
Requiere: pip install pypdfium2 pillow
"""
from pathlib import Path

import pypdfium2 as pdfium

ROOT = Path(__file__).resolve().parent.parent
PDF = ROOT / "public" / "Raul_Castaneda_CV.pdf"
OUT = ROOT / "src" / "assets" / "cv"

OUT.mkdir(parents=True, exist_ok=True)
for old in OUT.glob("page-*.png"):
    old.unlink()

pdf = pdfium.PdfDocument(str(PDF))
for i, page in enumerate(pdf, start=1):
    image = page.render(scale=2).to_pil()
    image.save(OUT / f"page-{i}.png", optimize=True)
    print(f"page-{i}.png {image.size}")
