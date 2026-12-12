
import json
from pathlib import Path
from html import escape


ROOT = Path(__file__).resolve().parent.parent


def load_profile():
    profile_path = ROOT / "profile" / "profile.json"

    with profile_path.open("r", encoding="utf-8") as file:
        return json.load(file)


def safe_svg_text(value):
    return escape(str(value))


def write_text(path, content):
    path = Path(path)
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(content, encoding="utf-8")
