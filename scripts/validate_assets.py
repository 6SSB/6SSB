import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image

from utils import ROOT, load_profile

EXPECTED_ASSETS = [
    "assets/animations/hero.svg",
    "assets/animations/hero.gif",
    "assets/animations/activity.svg",
    "assets/animations/activity.gif",
    "assets/animations/skills.svg",
    "assets/animations/skills.gif",
    "assets/animations/projects.svg",
    "assets/animations/projects.gif",
    "assets/animations/terminal.svg",
    "assets/animations/terminal.gif",
    "assets/animations/footer.svg",
    "assets/backgrounds/cosmic-grid.svg",
    "assets/backgrounds/particle-field.svg",
    "assets/backgrounds/orbital-background.svg",
    "assets/projects/redline.svg",
    "assets/projects/mini-rpg.svg",
    "assets/projects/maple-mc.svg",
    "assets/projects/first-mcp.svg",
    "assets/projects/spamming-chat.svg",
    "assets/projects/portfolio.svg",
    "assets/statistics/github-stats.svg",
    "assets/statistics/activity-stats.svg",
    "assets/statistics/language-stats.svg",
    "assets/icons/python.svg",
    "assets/icons/javascript.svg",
    "assets/icons/react.svg",
    "assets/icons/django.svg",
    "assets/icons/postgresql.svg",
    "assets/icons/vite.svg",
    "assets/icons/mcp.svg",
    "assets/icons/linux.svg",
    "assets/icons/git.svg",
    "assets/icons/security.svg",
]


def validate_file_non_empty(path: Path, errors: list[str]):
    if not path.exists():
        errors.append(f"Missing required file: {path.relative_to(ROOT)}")
        return False
    if path.stat().st_size == 0:
        errors.append(f"Empty (0-byte) file: {path.relative_to(ROOT)}")
        return False
    return True


def validate_svg(path: Path, errors: list[str]):
    try:
        content = path.read_text(encoding="utf-8")
        root = ET.fromstring(content)
        if not root.tag.endswith("svg"):
            errors.append(f"Invalid SVG root tag in {path.relative_to(ROOT)}: {root.tag}")
    except Exception as exc:
        errors.append(f"Invalid SVG XML in {path.relative_to(ROOT)}: {exc}")


def validate_gif(path: Path, errors: list[str]):
    try:
        with Image.open(path) as img:
            frames = getattr(img, "n_frames", 1)
            if frames <= 1:
                errors.append(f"GIF is static (expected >1 frame): {path.relative_to(ROOT)}")
    except Exception as exc:
        errors.append(f"Corrupt or unreadable GIF {path.relative_to(ROOT)}: {exc}")


def validate_readme(profile: dict, errors: list[str]):
    readme_path = ROOT / "README.md"
    if not validate_file_non_empty(readme_path, errors):
        return

    text = readme_path.read_text(encoding="utf-8")

    for marker in ("<<<<<<<", "=======", ">>>>>>>"):
        if marker in text:
            errors.append(f"Unresolved Git conflict marker '{marker}' found in README.md")

    unresolved = re.findall(r"<!-- SECTION:[A-Z0-9_-]+ -->", text)
    if unresolved:
        errors.append(f"Unresolved README section markers: {unresolved}")

    # Check every local relative asset reference in README.md
    refs = set(re.findall(r'src=["\']([^"\']+)["\']', text))
    refs.update(re.findall(r'!\[[^\]]*\]\(([^)]+)\)', text))

    for ref in sorted(refs):
        if ref.startswith(("http://", "https://", "#")):
            continue
        asset_path = (ROOT / ref).resolve()
        if not str(asset_path).startswith(str(ROOT.resolve())):
            errors.append(f"Path escapes repository root: {ref}")
            continue
        validate_file_non_empty(asset_path, errors)

    # Confirm all 6 projects and statuses appear
    for project in profile.get("projects", []):
        if project["name"] not in text:
            errors.append(f"Missing project in README.md: {project['name']}")
        if project["status"] not in text:
            errors.append(f"Missing project status '{project['status']}' for {project['name']} in README.md")


def main():
    errors: list[str] = []
    profile = load_profile()

    for rel_path in EXPECTED_ASSETS:
        full_path = ROOT / rel_path
        if validate_file_non_empty(full_path, errors):
            if full_path.suffix.lower() == ".svg":
                validate_svg(full_path, errors)
            elif full_path.suffix.lower() == ".gif":
                validate_gif(full_path, errors)

    validate_readme(profile, errors)

    if errors:
        print("Asset & README validation FAILED:", file=sys.stderr)
        for err in errors:
            print(f"  - {err}", file=sys.stderr)
        sys.exit(1)

    print(f"Validation PASSED: {len(EXPECTED_ASSETS)} assets and README.md verified cleanly.")


if __name__ == "__main__":
    main()
