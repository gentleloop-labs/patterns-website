"""Generate the website's brand images from the approved Doodle artwork.

Sources (never edited; checked by hash):
  brand-source/patterns-doodle-logo-v1.png   1254x1254 logo on gold
  brand-source/doodle-pose-sheet-v1.png      1254x1254 transparent 3x3 mascot poses

Run from the repo root:  npm run brand:assets   (needs Python 3 with Pillow)

Every output is a plain resize or crop of the approved artwork. The only pixel
change is to the mascot's alpha channel: the sheet carries a faint haze
(alpha < ~12) around each pose and a body alpha of 248-254, so alpha is
levelled to clear the haze and make the body fully opaque. Colour is untouched.
"""

import hashlib
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'brand-source'
STATIC = ROOT / 'static'

LOGO = SRC / 'patterns-doodle-logo-v1.png'
SHEET = SRC / 'doodle-pose-sheet-v1.png'
HASHES = {
    LOGO: 'd3b5c219a03c6e559d17282bc265b51525f66d71885b365f5ee2ec0d2ba4114e',
    SHEET: '31e32638bced3202bf1c892e8e5dfb8067638fe08a33471afb0501330378238f',
}

# The logo's flat background, sampled from its corners.
GOLD = (211, 159, 24)

# Square crop of the logo that keeps the full scribble with a slim gold margin.
# Used where every pixel counts (favicons).
FAVICON_CROP = (80, 82, 1174, 1176)

# Maskable icons: launchers may cut to a circle of 80% of the width. The
# scribble reaches 47% of the width from the centre, so it is drawn at 82%.
MASKABLE_SCALE = 0.82

# Pose cells in the sheet (row, column), named for what Doodle is doing.
POSES = {
    'standing': (0, 0),
    'wave': (0, 1),
    'walk': (0, 2),
    'journal': (1, 0),
    'sitting': (1, 1),
    'thinking': (1, 2),
    'heart': (2, 0),
    'cheer': (2, 1),
    'rest': (2, 2),
}
# Poses the site uses. Add a name here to publish another one.
PUBLISHED_POSES = ['wave']
POSE_HEIGHT = 240  # 3x the largest on-page height (80px)
POSE_PADDING = 0.04  # of the pose's larger side, on every edge

ALPHA_FLOOR = 12  # alpha at or below this becomes 0
ALPHA_CEIL = 246  # alpha at or above this becomes 255


def check_sources():
    for path, expected in HASHES.items():
        actual = hashlib.sha256(path.read_bytes()).hexdigest()
        if actual != expected:
            raise SystemExit(f'{path.name} does not match the approved artwork ({actual})')


def resize(image, size):
    """Lanczos resize; RGBA is resampled premultiplied so edges don't darken."""
    if image.mode == 'RGBA':
        return image.convert('RGBa').resize(size, Image.LANCZOS, reducing_gap=3.0).convert('RGBA')
    return image.resize(size, Image.LANCZOS, reducing_gap=3.0)


def save_png(image, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, optimize=True)
    print(f'{path.relative_to(ROOT)}  {image.width}x{image.height}')


def logo_assets():
    logo = Image.open(LOGO).convert('RGB')
    tight = logo.crop(FAVICON_CROP)

    # 512 for structured data and the share card; 160 for on-page marks (<= 56px).
    save_png(resize(logo, (512, 512)), STATIC / 'assets/logo.png')
    save_png(resize(logo, (160, 160)), STATIC / 'assets/logo-160.png')
    save_png(resize(logo, (180, 180)), STATIC / 'apple-touch-icon.png')
    save_png(resize(tight, (64, 64)), STATIC / 'favicon.png')

    ico = STATIC / 'favicon.ico'
    resize(tight, (48, 48)).save(ico, sizes=[(16, 16), (32, 32), (48, 48)])
    print(f'{ico.relative_to(ROOT)}  16/32/48')

    for size in (192, 512):
        save_png(resize(logo, (size, size)), STATIC / f'icons/Icon-{size}.png')
        inner = round(size * MASKABLE_SCALE)
        maskable = Image.new('RGB', (size, size), GOLD)
        offset = (size - inner) // 2
        maskable.paste(resize(logo, (inner, inner)), (offset, offset))
        save_png(maskable, STATIC / f'icons/Icon-maskable-{size}.png')


def level_alpha(image):
    span = ALPHA_CEIL - ALPHA_FLOOR
    alpha = image.getchannel('A').point(
        lambda a: 0 if a <= ALPHA_FLOOR else 255 if a >= ALPHA_CEIL else round((a - ALPHA_FLOOR) * 255 / span)
    )
    image = image.copy()
    image.putalpha(alpha)
    return image


def pose_assets():
    sheet = level_alpha(Image.open(SHEET).convert('RGBA'))
    cell_w, cell_h = sheet.width // 3, sheet.height // 3

    for name in PUBLISHED_POSES:
        row, col = POSES[name]
        cell = sheet.crop((col * cell_w, row * cell_h, (col + 1) * cell_w, (row + 1) * cell_h))
        left, top, right, bottom = cell.getchannel('A').getbbox()
        pad = round(max(right - left, bottom - top) * POSE_PADDING)
        pose = Image.new('RGBA', (right - left + 2 * pad, bottom - top + 2 * pad), (0, 0, 0, 0))
        pose.paste(cell.crop((left, top, right, bottom)), (pad, pad))

        width = round(pose.width * POSE_HEIGHT / pose.height)
        pose = resize(pose, (width, POSE_HEIGHT))
        out = STATIC / f'assets/mascot/doodle-{name}.webp'
        out.parent.mkdir(parents=True, exist_ok=True)
        # exact keeps colour under fully transparent pixels from being rewritten.
        pose.save(out, quality=92, alpha_quality=100, method=6, exact=True)
        print(f'{out.relative_to(ROOT)}  {pose.width}x{pose.height}')


if __name__ == '__main__':
    check_sources()
    logo_assets()
    pose_assets()
