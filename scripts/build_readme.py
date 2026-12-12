
import re

from utils import ROOT, load_profile


TEMPLATE_PATH = ROOT / "README.template.md"
OUTPUT_PATH = ROOT / "README.md"
SECTIONS_DIR = ROOT / "profile" / "sections"


def main():
    profile = load_profile()

    if not TEMPLATE_PATH.exists():
        raise FileNotFoundError(
            f"Template not found: {TEMPLATE_PATH}"
        )

    content = TEMPLATE_PATH.read_text(encoding="utf-8")

    section_names = profile.get("sections", [])

    for section_name in section_names:
        section_path = SECTIONS_DIR / f"{section_name}.md"

        if not section_path.exists():
            raise FileNotFoundError(
                f"Missing profile section: {section_path}"
            )

        marker = f"<!-- SECTION:{section_name.upper()} -->"

        if marker not in content:
            raise ValueError(
                f"Missing template marker: {marker}"
            )

        section_content = section_path.read_text(
            encoding="utf-8"
        ).strip()

        content = content.replace(
            marker,
            section_content
        )

    # Catch markers that have not been configured.
    remaining = re.findall(
        r"<!-- SECTION:[A-Z0-9_-]+ -->",
        content
    )

    if remaining:
        raise ValueError(
            f"Unprocessed section markers: {remaining}"
        )

    OUTPUT_PATH.write_text(
        content.rstrip() + "\n",
        encoding="utf-8"
    )

    print("Profile README generated successfully.")
    print(f"Output: {OUTPUT_PATH}")


if __name__ == "__main__":
    main()
