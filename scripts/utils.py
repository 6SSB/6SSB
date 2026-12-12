import json
from html import escape
from pathlib import Path
from PIL import ImageFont

ROOT = Path(__file__).resolve().parent.parent

DEFAULT_THEME = {
    "deep_black": "#05060A",
    "dark_navy": "#080D1B",
    "electric_blue": "#426BFF",
    "neon_violet": "#8B5CF6",
    "crimson_red": "#FF3158",
    "white": "#F4F6FF",
    "muted": "#94A3C8",
    "grid": "#182246",
}


def load_profile():
    profile_path = ROOT / "profile" / "profile.json"
    with profile_path.open("r", encoding="utf-8") as file:
        return json.load(file)


def get_theme(profile=None):
    profile = profile or load_profile()
    merged = dict(DEFAULT_THEME)
    merged.update(profile.get("theme", {}))
    return merged


def safe_svg_text(value):
    return escape(str(value), quote=True)


def write_text(path, content):
    target = Path(path)
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text(content.strip() + "\n", encoding="utf-8")


def hex_to_rgb(hex_color):
    cleaned = hex_color.lstrip("#")
    return tuple(int(cleaned[i : i + 2], 16) for i in (0, 2, 4))


def mix_color(color_a, color_b, amount):
    t = max(0.0, min(1.0, float(amount)))
    return tuple(int(color_a[i] + (color_b[i] - color_a[i]) * t) for i in range(3))


def load_font(size, bold=False, mono=False):
    if mono:
        candidates = [
            "C:/Windows/Fonts/consolab.ttf" if bold else "C:/Windows/Fonts/consola.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
            if bold
            else "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
        ]
    else:
        candidates = [
            "C:/Windows/Fonts/segoeuib.ttf" if bold else "C:/Windows/Fonts/segoeui.ttf",
            "C:/Windows/Fonts/arialbd.ttf" if bold else "C:/Windows/Fonts/arial.ttf",
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
            if bold
            else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        ]

    for candidate in candidates:
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue

    return ImageFont.load_default()
