"""Erzeugt die App-Symbole (Pixel-Aschenritter) für die installierbare Web-App."""
from PIL import Image, ImageDraw
import math, random

BG0 = (10, 8, 12)
BG1 = (34, 20, 30)

# 32x32 Pixel-Helm (Aschenritter)
# . = transparent, o = Kontur, H = Stahl, h = Glanz, s = Schatten, t = Goldband,
# k = Sehschlitz, g = Glühen, G = Glühen hell, r = Schal, R = Schal hell, e = Glut
ART = [
    "................................",
    "................................",
    "................................",
    "...............oo...............",
    "..............otto..............",
    "..........oooottttoooo..........",
    "........ooHhhhHttHHHHsoo........",
    ".......oHhhhHHHttHHHHHsso.......",
    "......oHhhHHHHHttHHHHHHsso......",
    "......oHhHHHHHHttHHHHHHHso......",
    ".....oHhHHHHHHHttHHHHHHHsso.....",
    ".....otttttttttttttttttttso.....",
    ".....oHhHHHHHHHHHHHHHHHHsso.....",
    ".....oHhHkkkkkkkkkkkkkkHsso.....",
    ".....oHhHkGgkkkkkkkkgGkHsso.....",
    ".....oHhHkkkkkkkkkkkkkkHsso.....",
    ".....oHhHHHHHHkkkkHHHHHHsso.....",
    ".....oHhHkHkHHkkkkHHkHkHsso.....",
    ".....oHhHHHHHHkkkkHHHHHHsso.....",
    ".....oHhHkHkHHkkkkHHkHkHsso.....",
    "......oHHHHHHHkkkkHHHHHHso......",
    "......oHHHHHHHHHHHHHHHHsso......",
    ".......osHHHHHHHHHHHHHsso.......",
    "......orrrrrsssssssssrrrro......",
    ".....orRRRRrrrrrrrrrrrRRRro.....",
    "....orRRrrrrrrrrrrrrrrrrRRro....",
    "....orrrrrrrrrreerrrrrrrrrro....",
    "....orrrro....oeeo....orrrro....",
    ".....oooo......oo......oooo.....",
    "................................",
    "................................",
    "................................",
]
COL = {
    'o': (10, 8, 14), 'H': (110, 110, 122), 'h': (170, 170, 184), 's': (58, 58, 68),
    't': (212, 167, 58), 'k': (7, 5, 10), 'g': (255, 122, 31), 'G': (255, 220, 140),
    'r': (122, 26, 26), 'R': (176, 52, 44), 'e': (255, 150, 60),
}


def base(size, art_scale, offset):
    """Hintergrund mit Glutschein, darauf der Helm."""
    img = Image.new('RGBA', (size, size), BG0 + (255,))
    px = img.load()
    cx, cy = size / 2, size * 0.62
    for y in range(size):
        for x in range(size):
            d = math.hypot(x - cx, y - cy) / (size * 0.62)
            t = max(0.0, 1 - d)
            px[x, y] = (
                int(BG0[0] + (BG1[0] + 40 - BG0[0]) * t * t),
                int(BG0[1] + (BG1[1] + 6 - BG0[1]) * t * t),
                int(BG0[2] + (BG1[2] - BG0[2]) * t * t),
                255,
            )
    # Glühen hinter dem Sehschlitz (eigene Ebene, echt überblendet)
    gl = Image.new('RGBA', (size, size), (0, 0, 0, 0))
    gd = ImageDraw.Draw(gl)
    gx, gy = offset[0] + 16 * art_scale, offset[1] + 14.5 * art_scale
    for r in range(int(9 * art_scale), 0, -max(1, art_scale // 2)):
        a = int(26 * (1 - r / (9 * art_scale)))
        gd.ellipse([gx - r * 1.6, gy - r * 0.7, gx + r * 1.6, gy + r * 0.7], fill=(255, 120, 40, max(1, a)))
    img = Image.alpha_composite(img, gl)
    d = ImageDraw.Draw(img)
    # Glutfunken
    rnd = random.Random(7)
    for _ in range(14):
        x = rnd.randint(3, 28)
        y = rnd.randint(2, 30)
        if ART[y][x] != '.':
            continue
        c = (255, 170, 70) if rnd.random() < .6 else (255, 110, 40)
        d.rectangle([offset[0] + x * art_scale, offset[1] + y * art_scale,
                     offset[0] + (x + 1) * art_scale - 1, offset[1] + (y + 1) * art_scale - 1], fill=c + (255,))
    # Helm
    for y, row in enumerate(ART):
        for x, ch in enumerate(row):
            if ch == '.':
                continue
            c = COL[ch]
            d.rectangle([offset[0] + x * art_scale, offset[1] + y * art_scale,
                         offset[0] + (x + 1) * art_scale - 1, offset[1] + (y + 1) * art_scale - 1], fill=c + (255,))
    return img


def main(out):
    # „any“-Symbole: Helm füllt die Fläche
    big = base(512, 16, (0, 0))
    big.save(f'{out}/icon-512.png')
    big.resize((192, 192), Image.NEAREST).save(f'{out}/icon-192.png')
    big.resize((180, 180), Image.LANCZOS).save(f'{out}/apple-touch-icon.png')
    # „maskable“: Helm kleiner in der sicheren Zone
    m = base(512, 11, (512 // 2 - 16 * 11, 512 // 2 - 16 * 11 + 8))
    m.save(f'{out}/icon-maskable-512.png')


if __name__ == '__main__':
    import sys
    main(sys.argv[1] if len(sys.argv) > 1 else 'app')
