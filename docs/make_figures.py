"""Draw the figures from committed files.

    python docs/make_figures.py   ->  docs/img/prices.png, kb.png, checks.png

Prices come from the PRICES table in server/server.js, knowledge-base chunks from
server/kb/*.md (split the same way server/rag.js splits them), and the check table
from docs/smoke_results.json (written by docs/smoke_test.mjs). Nothing is typed by hand.
"""
import json
import re
from pathlib import Path

import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "docs" / "img"

LAGOON, GREY = "#006270", "#808080"  # one project colour; the rest is grey
PAPER, INK, MUTED, GRID = "#ffffff", "#1c1917", "#6b645f", "#e7e5e4"

plt.rcParams.update({
    "font.family": "DejaVu Sans", "font.size": 11, "text.color": INK,
    "axes.facecolor": PAPER, "figure.facecolor": PAPER, "savefig.facecolor": PAPER,
    "axes.edgecolor": GRID, "axes.labelcolor": MUTED, "axes.spines.top": False,
    "axes.spines.right": False, "axes.spines.left": False, "axes.grid": True,
    "axes.grid.axis": "x", "grid.color": GRID, "grid.linewidth": 0.8,
    "xtick.color": MUTED, "ytick.color": INK, "axes.axisbelow": True,
})


def head(ax, title, sub):
    ax.set_title(title, loc="left", fontsize=14, fontweight="bold", pad=28)
    ax.text(0, 1.04, sub, transform=ax.transAxes, fontsize=9.5, color=MUTED)


def prices():
    src = (ROOT / "server" / "server.js").read_text(encoding="utf-8")
    block = src.split("const PRICES = {")[1].split("};")[0]
    rows = re.findall(r"name: '([^']+)',\s*price: (\d+),\s*unit: '(\w+)'", block)
    rows = sorted(((n, int(p), u) for n, p, u in rows), key=lambda r: r[1])
    fig, ax = plt.subplots(figsize=(10, 4.2))
    ys = range(len(rows))
    ax.barh(ys, [r[1] for r in rows], 0.6, color=LAGOON)
    for y, (n, p, u) in zip(ys, rows):
        ax.text(p + 150, y, f"\u20b1{p:,} per {u}", va="center", fontsize=10.5)
    ax.set_yticks(list(ys), [r[0] for r in rows])
    ax.set_xlim(0, 19500); ax.tick_params(axis="y", length=0)
    ax.xaxis.set_major_formatter(lambda v, _: f"\u20b1{v:,.0f}")
    ax.grid(axis="y", visible=False)
    head(ax, "The server's price list", f"{len(rows)} bookable items. Totals are always computed from this table, never from the browser.")
    fig.tight_layout()
    fig.savefig(OUT / "prices.png", dpi=150)
    plt.close(fig)
    return rows


def kb():
    """Same split as server/rag.js: break before a line starting with # or ##, keep pieces over 40 characters."""
    rows = []
    for f in sorted((ROOT / "server" / "kb").glob("*.md")):
        text = f.read_text(encoding="utf-8")
        pieces = [s.strip() for s in re.split(r"\n(?=#{1,2} )", text)]
        pieces = [s for s in pieces if len(s) > 40]
        rows.append((f.name, len(pieces), len(text.split())))
    fig, ax = plt.subplots(figsize=(10, 3.6))
    ys = range(len(rows))
    ax.barh(ys, [r[1] for r in rows], 0.6, color=LAGOON)
    for y, (n, c, w) in zip(ys, rows):
        ax.text(c + 0.15, y, f"{c} chunks, {w} words", va="center", fontsize=10.5)
    ax.set_yticks(list(ys), [r[0] for r in rows]); ax.invert_yaxis()
    ax.set_xlim(0, max(r[1] for r in rows) + 5); ax.tick_params(axis="y", length=0)
    ax.grid(axis="y", visible=False)
    total = sum(r[1] for r in rows)
    head(ax, "What Selene can retrieve", f"{total} chunks from {len(rows)} markdown files, split at every # and ## heading, exactly as server/rag.js does.")
    fig.tight_layout()
    fig.savefig(OUT / "kb.png", dpi=150)
    plt.close(fig)
    return rows


def checks():
    data = json.loads((ROOT / "docs" / "smoke_results.json").read_text())
    res = data["results"]
    cells = [[r["group"], r["name"], r["expected"], r["got"], "pass" if r["pass"] else "FAIL"] for r in res]
    cols = ["Area", "What was checked", "Expected", "Got", "Result"]
    rows = len(cells) + 1
    fig = plt.figure(figsize=(13, 0.36 * rows + 0.7))
    ax = fig.add_axes([0.01, 0, 0.98, 1 - 0.7 / (0.36 * rows + 0.7)]); ax.axis("off")
    t = ax.table(cellText=cells, colLabels=cols, bbox=[0, 0, 1, 1], cellLoc="left",
                 colWidths=[0.1, 0.5, 0.14, 0.14, 0.08])
    t.auto_set_font_size(False); t.set_fontsize(10)
    for (i, j), cell in t.get_celld().items():
        cell.set_edgecolor(GRID); cell.PAD = 0.03
        if i == 0:
            cell.set_facecolor(INK); cell.set_text_props(color="white", fontweight="bold")
        else:
            cell.set_facecolor("#e3f1f2" if j == 4 else "white")
    passed = sum(r["pass"] for r in res)
    fig.text(0.012, 1 - 0.12 / (0.36 * rows + 0.7), f"{passed} of {len(res)} checks passed", fontsize=16, fontweight="bold", va="top")
    fig.savefig(OUT / "checks.png", dpi=130, bbox_inches="tight")
    plt.close(fig)
    return res


if __name__ == "__main__":
    OUT.mkdir(parents=True, exist_ok=True)
    p, k, c = prices(), kb(), checks()
    print(f"prices: {len(p)} items | kb: {sum(r[1] for r in k)} chunks in {len(k)} files | checks: {sum(r['pass'] for r in c)}/{len(c)}")
