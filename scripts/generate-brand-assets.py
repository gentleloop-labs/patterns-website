"""Generate the website's brand images from the approved Doodle artwork.

Sources (never edited; checked by hash):
  brand-source/patterns-doodle-logo-v1.png   1254x1254 logo on gold
  brand-source/doodle-pose-sheet-v1.png      charcoal Doodle, for light backgrounds
  brand-source/doodle-pose-sheet-dark-v1.png cream Doodle, for dark backgrounds
  (both 1254x1254, transparent, the same nine poses in a 3x3 grid)

Run from the repo root:  npm run brand:assets   (needs Python 3 with Pillow)

Every output is a plain resize or crop of the approved artwork. The only pixel
change is to the mascot's alpha channel: the sheets carry a faint haze
(alpha < ~12) around each pose and a body alpha of 248-254, so alpha is
levelled to clear the haze and make the body fully opaque. Colour is untouched.

The two sheets are drawn in register, so each pose is cut from the same sheet
rectangle in both (the union of the two outlines plus padding). Light and dark
files for a pose therefore share dimensions and alignment, and switching theme
moves nothing. All poses use one scale, so Doodle stays the same size.
"""

import hashlib
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'brand-source'
STATIC = ROOT / 'static'

LOGO = SRC / 'patterns-doodle-logo-v1.png'
SHEETS = {
    'light': SRC / 'doodle-pose-sheet-v1.png',
    'dark': SRC / 'doodle-pose-sheet-dark-v1.png',
}
HASHES = {
    LOGO: 'd3b5c219a03c6e559d17282bc265b51525f66d71885b365f5ee2ec0d2ba4114e',
    SHEETS['light']: '31e32638bced3202bf1c892e8e5dfb8067638fe08a33471afb0501330378238f',
    SHEETS['dark']: 'b2b7e4c507171b25b70b4d1f6edf3dda47ffbef20c06fee9229bb2f86fda0a96',
}
POSE_MODULE = ROOT / 'src/lib/data/mascotPoses.ts'

# The logo's flat background, sampled from its corners.
GOLD = (211, 159, 24)

# Favicons and the regular install icons get rounded corners, matching the
# on-page logo (8px on 36px). Browsers draw favicons exactly as shaped, so the
# corners are transparent in the file. The Apple touch icon and maskable icons
# stay square: iOS and Android mask those themselves.
ROUNDED_RADIUS = 0.22  # of the icon's width

# Maskable icons: launchers may cut to a circle of 80% of the width. The
# scribble reaches 47% of the width from the centre, so it is drawn at 82%.
MASKABLE_SCALE = 0.82

# Poses in sheet reading order (row by row), named for what Doodle is doing.
POSES = [
    'neutral', 'waving', 'walking',
    'journaling', 'waiting', 'thinking',
    'heart', 'celebrating', 'resting',
]
POSE_MAX_HEIGHT = 240  # the tallest pose; 3x the largest on-page height (80px)
POSE_PADDING = 12  # sheet pixels of clear space on every edge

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


def rounded(image, size):
    """Resize to a square icon with antialiased, transparent rounded corners."""
    big = size * 8
    mask = Image.new('L', (big, big), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, big - 1, big - 1), radius=round(big * ROUNDED_RADIUS), fill=255)
    icon = resize(image, (size, size)).convert('RGBA')
    icon.putalpha(resize(mask, (size, size)))
    return icon


def save_png(image, path):
    path.parent.mkdir(parents=True, exist_ok=True)
    image.save(path, optimize=True)
    print(f'{path.relative_to(ROOT)}  {image.width}x{image.height}')


def logo_assets():
    logo = Image.open(LOGO).convert('RGB')

    # 512 for structured data and the share card; 160 for on-page marks (<= 56px).
    save_png(resize(logo, (512, 512)), STATIC / 'assets/logo.png')
    save_png(resize(logo, (160, 160)), STATIC / 'assets/logo-160.png')
    save_png(resize(logo, (180, 180)), STATIC / 'apple-touch-icon.png')
    save_png(rounded(logo, 64), STATIC / 'favicon.png')

    # Each .ico size is rounded at its own resolution, not scaled down from 48.
    ico = STATIC / 'favicon.ico'
    frames = [rounded(logo, s) for s in (48, 32, 16)]
    frames[0].save(ico, sizes=[(48, 48), (32, 32), (16, 16)], append_images=frames[1:])
    print(f'{ico.relative_to(ROOT)}  16/32/48')

    for size in (192, 512):
        save_png(rounded(logo, size), STATIC / f'icons/Icon-{size}.png')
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


def gap_splits(alpha, axis):
    """Split points for a 3-wide grid: the centres of the two widest empty
    bands between poses, so a pose that strays past a third is never cut."""
    filled = (np.asarray(alpha) > 0).any(axis=axis)
    runs, start = [], None
    for i, f in enumerate(filled):
        if not f and start is None:
            start = i
        if f and start is not None:
            if start > 0:
                runs.append((i - start, start, i))
            start = None
    widest = sorted(sorted(runs, reverse=True)[:2], key=lambda r: r[1])
    if len(widest) != 2:
        raise SystemExit('could not find the 3x3 grid gaps')
    return [0] + [(a + b) // 2 for _, a, b in widest] + [len(filled)]


def pose_assets():
    sheets = {name: level_alpha(Image.open(path).convert('RGBA')) for name, path in SHEETS.items()}
    if len({im.size for im in sheets.values()}) != 1:
        raise SystemExit('light and dark sheets differ in size')

    # Grid lines must fall in gaps empty on both sheets.
    union = np.maximum(*(np.asarray(im.getchannel('A')) for im in sheets.values()))
    xs, ys = gap_splits(union, 0), gap_splits(union, 1)

    boxes = []
    for i, name in enumerate(POSES):
        row, col = divmod(i, 3)
        cell = (xs[col], ys[row], xs[col + 1], ys[row + 1])
        left, top, right, bottom = Image.fromarray(union).crop(cell).getbbox()
        boxes.append((
            cell[0] + left - POSE_PADDING, cell[1] + top - POSE_PADDING,
            cell[0] + right + POSE_PADDING, cell[1] + bottom + POSE_PADDING,
        ))

    scale = POSE_MAX_HEIGHT / max(b[3] - b[1] for b in boxes)
    out_dir = STATIC / 'assets/mascot'
    out_dir.mkdir(parents=True, exist_ok=True)
    dims = {}
    for name, box in zip(POSES, boxes):
        size = (round((box[2] - box[0]) * scale), round((box[3] - box[1]) * scale))
        dims[name] = size
        for variant, sheet in sheets.items():
            # crop() pads with transparency where the padded box leaves the sheet.
            pose = resize(sheet.crop(box), size)
            out = out_dir / f'doodle-{name}-{variant}.webp'
            # exact keeps colour under fully transparent pixels from being rewritten.
            pose.save(out, quality=92, alpha_quality=100, method=6, exact=True)
        print(f'assets/mascot/doodle-{name}-{{light,dark}}.webp  {size[0]}x{size[1]}')

    lines = [
        '// Generated by scripts/generate-brand-assets.py. Do not edit by hand.',
        '// Light and dark files of a pose share these dimensions exactly.',
        '',
        'export const mascotPoses = {',
        *[f'  {name}: {{ width: {w}, height: {h} }},' for name, (w, h) in dims.items()],
        '} as const;',
        '',
        'export type MascotPose = keyof typeof mascotPoses;',
        '',
    ]
    POSE_MODULE.write_text('\n'.join(lines))
    print(POSE_MODULE.relative_to(ROOT))


if __name__ == '__main__':
    check_sources()
    logo_assets()
    pose_assets()
