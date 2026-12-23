"""Shapes any text correctly in Telugu, Hindi or English and saves its outline for the 3D studio. usage: glyphs.py fontdir out.json text..."""
import sys, json, uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
d, out, *texts = sys.argv[1:]
F = {n: (TTFont(f'{d}/{n}.ttf'), hb.Font(hb.Face(open(f'{d}/{n}.ttf', 'rb').read()))) for n in ('latin', 'deva', 'telu')}
res = {}
for t in texts:
    n = 'telu' if any('\u0c00' <= c <= '\u0c7f' for c in t) else 'deva' if any('\u0900' <= c <= '\u097f' for c in t) else 'latin'
    tt, hf = F[n]; b = hb.Buffer(); b.add_str(t); b.guess_segment_properties(); hb.shape(hf, b)
    gs, order, x, parts = tt.getGlyphSet(), tt.getGlyphOrder(), 0, []
    for i, p in zip(b.glyph_infos, b.glyph_positions):
        pen = SVGPathPen(gs); gs[order[i.codepoint]].draw(TransformPen(pen, (1, 0, 0, -1, x + p.x_offset, -p.y_offset))); parts.append(pen.getCommands()); x += p.x_advance
    res[t] = [q for q in parts if q]
json.dump(res, open(out, 'w'), ensure_ascii=False)
