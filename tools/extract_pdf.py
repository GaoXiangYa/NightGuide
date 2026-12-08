#!/usr/bin/env python3
"""从 source.pdf 抽取文本层，供人工整理知识库使用。

依赖 poppler-utils：pdfinfo、pdftotext。
用法：
    python3 tools/extract_pdf.py
输出：
    data/raw/pages.json  # 按 PDF 页顺序的文本数组（0-based）
    data/raw/meta.json   # 页数、文件哈希等
"""
from __future__ import annotations

import hashlib
import json
import re
import subprocess
import sys
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "source.pdf"
OUT_DIR = ROOT / "data" / "raw"


def require(binary: str) -> None:
    if not shutil_which(binary):
        sys.exit(f"缺少 {binary}，请先安装 poppler-utils（macOS: brew install poppler）。")


def shutil_which(binary: str) -> str | None:
    from shutil import which

    return which(binary)


def pdf_pages(path: Path) -> int:
    info = subprocess.run(["pdfinfo", str(path)], capture_output=True, text=True, check=True).stdout
    match = re.search(r"^Pages:\s+(\d+)", info, re.MULTILINE)
    if not match:
        sys.exit("无法读取 PDF 页数")
    return int(match.group(1))


def main() -> None:
    require("pdfinfo")
    require("pdftotext")
    if not SOURCE.exists():
        sys.exit(f"未找到 {SOURCE}。请把原始 PDF 放到项目根目录并命名为 source.pdf。")

    pages = pdf_pages(SOURCE)
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    texts: list[str] = []
    for page in range(1, pages + 1):
        result = subprocess.run(
            ["pdftotext", "-f", str(page), "-l", str(page), "-layout", "-enc", "UTF-8", str(SOURCE), "-"],
            capture_output=True,
            text=True,
            check=True,
        )
        texts.append(result.stdout)
        if page % 20 == 0:
            print(f"  extracted {page}/{pages}")

    (OUT_DIR / "pages.json").write_text(json.dumps(texts, ensure_ascii=False), encoding="utf-8")
    meta = {
        "source": SOURCE.name,
        "pages": pages,
        "sha256": hashlib.sha256(SOURCE.read_bytes()).hexdigest(),
        "extracted_at": datetime.now(timezone.utc).isoformat(),
        "note": "文本层由原 PDF 携带，非本脚本 OCR；存在识别噪声，需人工校对。",
    }
    (OUT_DIR / "meta.json").write_text(json.dumps(meta, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"done: {pages} pages -> {OUT_DIR / 'pages.json'}")


if __name__ == "__main__":
    main()
