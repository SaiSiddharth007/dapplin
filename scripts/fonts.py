"""Gives Baloo Tammudu 2 the same line metrics as Baloo 2, so Telugu letters sit in the middle of tiles beside English and Hindi. SIL OFL 1.1."""
from fontTools.ttLib import TTFont
t = TTFont('node_modules/@fontsource-variable/baloo-tammudu-2/files/baloo-tammudu-2-telugu-wght-normal.woff2')
h, o = t['hhea'], t['OS/2']; h.ascent, h.descent, h.lineGap = 1078, -524, 0
o.sTypoAscender, o.sTypoDescender, o.sTypoLineGap, o.usWinAscent, o.usWinDescent = 1078, -524, 0, 1078, 524
t.save('src/fonts/tammudu-telugu.woff2')
