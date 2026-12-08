"""
Generador de tarjetas de póster de CineCuba para películas sin cartel original.

Crea una tarjeta vertical sobria con la identidad del sitio (colores de src/index.css y
tipografías Fraunces/Inter de @fontsource). No es un cartel: es una ficha del archivo.
No forma parte del bundle; solo se ejecuta a mano.

Requisitos: Python 3 con Pillow (no usa dependencias del proyecto).

Uso (desde la raíz del repo):
  python scripts/generate-poster-card.py --title "Mañana" --year 2006 \
      --director "Alejandro Moya (Iskánder)" --out src/assets/posters/manana.jpg
"""
import argparse
import os
import random
import sys

from PIL import Image, ImageChops, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Paleta oficial (src/index.css, «Cine en movimiento»).
NOCHE = (0x07, 0x18, 0x27)
PETROLEO = (0x17, 0x3D, 0x50)
TURQUESA = (0x12, 0xC9, 0xC3)
MARFIL = (0xF5, 0xF0, 0xE6)

W, H = 600, 900
MARGIN = 64  # margen lateral del texto (mínimo exigido: 48)
FRAME_INSET = 22

FONTSOURCE = os.path.join(ROOT, "node_modules", "@fontsource")
FONTS = {
    "title": [os.path.join(FONTSOURCE, "fraunces", "files", "fraunces-latin-700-normal.woff"),
              "C:/Windows/Fonts/georgiab.ttf"],
    "brand": [os.path.join(FONTSOURCE, "fraunces", "files", "fraunces-latin-600-normal.woff"),
              "C:/Windows/Fonts/georgia.ttf"],
    "semibold": [os.path.join(FONTSOURCE, "inter", "files", "inter-latin-600-normal.woff"),
                 "C:/Windows/Fonts/seguisb.ttf"],
    "regular": [os.path.join(FONTSOURCE, "inter", "files", "inter-latin-400-normal.woff"),
                "C:/Windows/Fonts/segoeui.ttf"],
}


def font(kind, size):
    for path in FONTS[kind]:
        if os.path.exists(path):
            return ImageFont.truetype(path, size)
    sys.exit(f"No se encuentra ninguna fuente para '{kind}': {FONTS[kind]}")


def mix(a, b, t):
    """Mezcla el color a con b en proporción t (0 = a, 1 = b)."""
    return tuple(round(x + (y - x) * t) for x, y in zip(a, b))


def text_width(draw, text, f):
    l, _, r, _ = draw.textbbox((0, 0), text, font=f)
    return r - l


def wrap(draw, text, f, max_w):
    """Reparte las palabras en líneas que quepan en max_w; None si alguna palabra no cabe."""
    lines, current = [], ""
    for word in text.split():
        candidate = f"{current} {word}".strip()
        if text_width(draw, candidate, f) <= max_w:
            current = candidate
        else:
            if not current or text_width(draw, word, f) > max_w:
                return None
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def fit(draw, text, kind, max_w, start, minimum, max_lines):
    """Mayor tamaño (de start a minimum) en que el texto cabe en max_w con max_lines líneas."""
    for size in range(start, minimum - 1, -2):
        f = font(kind, size)
        lines = wrap(draw, text, f, max_w)
        if lines and len(lines) <= max_lines:
            return f, lines
    sys.exit(f"El texto «{text}» no cabe ni a {minimum}px en {max_lines} líneas.")


def draw_lines(draw, lines, f, y, fill, line_gap, checks):
    """Dibuja líneas centradas desde y; devuelve la y siguiente y anota cajas para comprobarlas."""
    ascent, descent = f.getmetrics()
    for line in lines:
        w = text_width(draw, line, f)
        x = (W - w) / 2
        draw.text((x, y), line, font=f, fill=fill)
        checks.append((line, draw.textbbox((x, y), line, font=f)))
        y += ascent + descent + line_gap
    return y


def build(title, year, director):
    img = Image.new("RGB", (W, H), NOCHE)
    draw = ImageDraw.Draw(img)

    # Degradado vertical muy sutil: noche arriba, un toque de petróleo abajo.
    for yy in range(H):
        draw.line([(0, yy), (W, yy)], fill=mix(NOCHE, PETROLEO, 0.45 * yy / (H - 1)))
    # Tramado imperceptible (±2 niveles, semilla fija) para evitar bandas en el degradado oscuro.
    rng = random.Random(1959)
    noise = Image.frombytes("L", (W, H), bytes(rng.randrange(126, 131) for _ in range(W * H)))
    img = ImageChops.add(img, Image.merge("RGB", (noise,) * 3), scale=1, offset=-128)
    draw = ImageDraw.Draw(img)

    # Marco fino con el color de acento.
    draw.rectangle([FRAME_INSET, FRAME_INSET, W - 1 - FRAME_INSET, H - 1 - FRAME_INSET],
                   outline=mix(NOCHE, TURQUESA, 0.75), width=2)

    max_w = W - 2 * MARGIN
    checks = []

    # Bloque principal: título, año y dirección, centrado en la zona superior-media.
    f_title, title_lines = fit(draw, title, "title", max_w, 96, 40, 4)
    f_year = font("semibold", 30)
    f_dir, dir_lines = fit(draw, f"Dirección: {director}", "regular", max_w, 24, 16, 3)

    ta, td = f_title.getmetrics()
    ya, yd = f_year.getmetrics()
    da, dd = f_dir.getmetrics()
    title_gap, dir_gap = 6, 4
    block_h = (len(title_lines) * (ta + td) + (len(title_lines) - 1) * title_gap
               + 36 + (ya + yd) + 28 + len(dir_lines) * (da + dd) + (len(dir_lines) - 1) * dir_gap)
    y = max(150, round(380 - block_h / 2))

    y = draw_lines(draw, title_lines, f_title, y, MARFIL, title_gap, checks) - title_gap + 36
    y = draw_lines(draw, [str(year)], f_year, y, TURQUESA, 0, checks) + 28
    draw_lines(draw, dir_lines, f_dir, y, mix(NOCHE, MARFIL, 0.8), dir_gap, checks)

    # Pie: línea fina, «CineCuba» y «Archivo del cine cubano».
    sep_y = 770
    draw.line([(W / 2 - 70, sep_y), (W / 2 + 70, sep_y)], fill=mix(NOCHE, MARFIL, 0.35), width=1)
    f_brand = font("brand", 30)
    f_sub = font("regular", 15)
    y = draw_lines(draw, ["CineCuba"], f_brand, sep_y + 16, MARFIL, 0, checks)
    draw_lines(draw, ["Archivo del cine cubano"], f_sub, y + 2, mix(NOCHE, TURQUESA, 0.9), 0, checks)

    # Comprobación: ningún texto invade los márgenes ni el marco.
    for text, (l, t, r, b) in checks:
        if l < 48 or r > W - 48 or t < FRAME_INSET + 8 or b > H - FRAME_INSET - 8:
            sys.exit(f"El texto «{text}» se sale de los márgenes: {(l, t, r, b)}")
    return img, checks


def save(img, out):
    os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
    for quality in (82, 78):
        # subsampling=0 (4:4:4): bordes nítidos en el texto de color.
        img.save(out, "JPEG", quality=quality, progressive=True, optimize=True, subsampling=0)
        if os.path.getsize(out) <= 150 * 1024:
            break
    return quality


def main():
    sys.stdout.reconfigure(encoding="utf-8")
    p = argparse.ArgumentParser(description="Genera una tarjeta de póster de CineCuba (600×900 JPEG).")
    p.add_argument("--title", required=True)
    p.add_argument("--year", required=True)
    p.add_argument("--director", required=True)
    p.add_argument("--out", required=True)
    a = p.parse_args()

    img, checks = build(a.title, a.year, a.director)
    quality = save(img, a.out)
    print(f"{a.out}: {W}×{H}, calidad {quality}, {os.path.getsize(a.out) / 1024:.1f} KB")
    for text, box in checks:
        print(f"  «{text}» → caja {box}")


if __name__ == "__main__":
    main()
