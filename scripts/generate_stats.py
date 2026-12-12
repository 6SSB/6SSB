
import json
import os
from urllib.request import Request, urlopen
from urllib.error import URLError, HTTPError

from utils import ROOT, load_profile, safe_svg_text


OUTPUT = ROOT / "assets" / "statistics" / "github-stats.svg"


def fetch_github_user(username):
    url = f"https://api.github.com/users/{username}"

    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "6SSB-Profile-Generator"
    }

    token = os.environ.get("GITHUB_TOKEN")

    if token:
        headers["Authorization"] = f"Bearer {token}"

    request = Request(url, headers=headers)

    try:
        with urlopen(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))

    except HTTPError as error:
        raise RuntimeError(
            f"GitHub API returned HTTP {error.code}"
        ) from error

    except URLError as error:
        raise RuntimeError(
            f"Could not connect to GitHub: {error}"
        ) from error


def create_svg(username, data):
    username = safe_svg_text(username)

    stats = [
        ("PUBLIC REPOSITORIES", data.get("public_repos", 0)),
        ("FOLLOWERS", data.get("followers", 0)),
        ("FOLLOWING", data.get("following", 0)),
        ("PUBLIC GISTS", data.get("public_gists", 0))
    ]

    positions = [130, 365, 600, 835]

    cards = []

    for (label, value), x in zip(stats, positions):
        cards.append(f"""
        <g transform="translate({x}, 0)">
            <text x="0" y="64"
                  fill="#FFFFFF"
                  font-size="30"
                  font-weight="bold"
                  font-family="Arial">{value}</text>

            <text x="0" y="94"
                  fill="#AAB5D8"
                  font-size="12"
                  letter-spacing="1"
                  font-family="monospace">{safe_svg_text(label)}</text>
        </g>
        """)

    return f"""<svg xmlns="http://www.w3.org/2000/svg"
    width="1000" height="145" viewBox="0 0 1000 145">

    <defs>
        <linearGradient id="border">
            <stop offset="0%" stop-color="#526BFF"/>
            <stop offset="50%" stop-color="#8255D9"/>
            <stop offset="100%" stop-color="#F04468"/>
        </linearGradient>
    </defs>

    <rect x="2" y="2" width="996" height="141" rx="16"
          fill="#080B18" stroke="url(#border)" stroke-width="2"/>

    <text x="35" y="30" fill="#8291C9"
          font-size="11" font-family="monospace">
        GITHUB / PUBLIC ACCOUNT STATISTICS
    </text>

    {''.join(cards)}

    <text x="965" y="130" text-anchor="end"
          fill="#526BFF" font-size="10"
          font-family="monospace">{username}</text>

    </svg>
    """


def main():
    profile = load_profile()
    username = profile["identity"]["username"]

    print(f"Fetching public GitHub statistics for {username}...")

    data = fetch_github_user(username)

    OUTPUT.parent.mkdir(parents=True, exist_ok=True)
    OUTPUT.write_text(
        create_svg(username, data),
        encoding="utf-8"
    )

    print(f"Statistics generated: {OUTPUT}")


if __name__ == "__main__":
    main()
