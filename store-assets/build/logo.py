from PIL import Image, ImageDraw, ImageFont, ImageChops, ImageFilter
import sys
SRC = '../source'
def cutout(path):
    im = Image.open(path).convert('RGB')
    W, H = im.size
    px = im.load()
    # bounding box of the non-white shape
    gray = im.convert('L')
    mask = gray.point(lambda v: 255 if v < 238 else 0)
    l, t, r, b = mask.getbbox()
    # corner radius: rows from the top until the left edge reaches the bbox
    rad = 0
    for y in range(t, t + (b - t) // 2):
        row = [x for x in range(l, l + (r - l) // 2) if mask.getpixel((x, y))]
        if row and row[0] <= l + 1:
            rad = y - t; break
    # vector mask (4x supersampled), slightly inset to avoid any white fringe
    S = 4; inset = 3
    big = Image.new('L', (W * S, H * S), 0)
    ImageDraw.Draw(big).rounded_rectangle(((l + inset) * S, (t + inset) * S, (r - inset) * S, (b - inset) * S), radius=max(rad - inset, 1) * S, fill=255)
    m = big.resize((W, H), Image.LANCZOS)
    out = im.convert('RGBA'); out.putalpha(m)
    return out.crop((l, t, r, b)), (r - l), rad

def font(name, size): return ImageFont.truetype(f'/usr/share/fonts/noto/{name}.ttf', size)

def letter(img, size_frac, color, fontname, dy=0.0, box=None):
    W, H = img.size
    x0, y0, x1, y1 = box or (0, 0, W, H)
    bw, bh = x1 - x0, y1 - y0
    f = font(fontname, int(bh * size_frac))
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    # center by the glyph's ink box
    bb = d.textbbox((0, 0), 'ع', font=f)
    gw, gh = bb[2] - bb[0], bb[3] - bb[1]
    x = x0 + (bw - gw) / 2 - bb[0]
    y = y0 + (bh - gh) / 2 - bb[1] + dy * bh
    d.text((x, y), 'ع', font=f, fill=color)
    return Image.alpha_composite(img, layer)

def on_canvas(shape, canvas, art):
    """Place the shape, scaled to `art` px, centred on a transparent canvas (store icon rule: 96 art on 128)."""
    c = Image.new('RGBA', (canvas, canvas), (0, 0, 0, 0))
    s = shape.copy(); s.thumbnail((art, art), Image.LANCZOS)
    c.alpha_composite(s, ((canvas - s.width) // 2, (canvas - s.height) // 2))
    return c

fontname = sys.argv[1] if len(sys.argv) > 1 else 'NotoKufiArabic-Bold'
# A: flat squircle + white letter
sq, w, rad = cutout(f'{SRC}/logo-base-squircle.png')
A = letter(sq, 0.62, (255, 255, 255, 255), fontname)
A.save('logo-A.png')
# B: keycap + teal letter on the keycap
kc, w2, rad2 = cutout(f'{SRC}/logo-base-keycap.png')
# find the keycap top face: brightest region in the middle
g = kc.convert('L')
Wk, Hk = kc.size
top = g.point(lambda v: 255 if v > 238 else 0).getbbox()
B = letter(kc, 0.62, (13, 148, 136, 255), fontname, dy=-0.02, box=top)
B.save('logo-B.png')
print('A', sq.size, rad, ' B', kc.size, rad2, 'face', top)
