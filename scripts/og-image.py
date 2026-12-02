"""Gera public/og.jpg (1200x630) com a marca. Uso: python3 scripts/og-image.py
Requer Pillow. Textos e cores seguem DESIGN.md; edite aqui se mudar o nome ou a cidade."""
from PIL import Image, ImageDraw, ImageFont

NAME, KIND, PLACE = 'O site da sua', 'clínica', 'Kyberno Atelier · sites para clínicas odontológicas'
W, H, S = 1200, 630, 2
ivory, ink, stone, bronze = (244, 239, 231), (30, 27, 23), (94, 87, 76), (138, 106, 67)

def font(path, size, axes=None):
    f = ImageFont.truetype(path, size * S)
    if axes:
        f.set_variation_by_axes(axes)
    return f

fr = lambda size, it=False: font(f"public/fonts/fraunces-latin-opsz-{'italic' if it else 'normal'}.woff2", size, [144, 300])
ui = lambda size, w=400: font(f'public/fonts/instrument-sans-latin-{w}-normal.woff2', size)

im = Image.new('RGB', (W * S, H * S), ivory)
d = ImageDraw.Draw(im)
y0 = 500
d.line([(72 * S, y0 * S), ((W - 72) * S, y0 * S)], fill=ink, width=2)
cx, r = 870, 250
d.arc([(cx - r) * S, (y0 - r) * S, (cx + r) * S, (y0 + r) * S], 180, 360, fill=bronze, width=3)
mx, my = 72, 92
d.arc([(mx + 8) * S, (my - 12) * S, (mx + 32) * S, (my + 12) * S], 180, 360, fill=bronze, width=3)
d.line([(mx * S, (my + 1) * S), ((mx + 40) * S, (my + 1) * S)], fill=bronze, width=3)
d.text(((mx + 56) * S, (my - 14) * S), PLACE, font=ui(20, 500), fill=stone)
d.text((66 * S, 170 * S), NAME, font=fr(118), fill=ink)
d.text((70 * S, 300 * S), KIND, font=fr(96, True), fill=bronze)
d.text((72 * S, (y0 + 30) * S), 'Agendamento pelo WhatsApp, pensado para o celular, dentro das regras do CFO.', font=ui(21), fill=stone)
d.text((72 * S, (y0 + 66) * S), 'Toque para ver a prévia', font=ui(21, 600), fill=ink)
im.resize((W, H), Image.LANCZOS).save('public/og.jpg', quality=88)
print('public/og.jpg')
