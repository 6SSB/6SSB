import json
import os
from collections import Counter
from urllib.error import HTTPError, URLError
from urllib.request import Request, urlopen

from utils import ROOT, get_theme, load_profile, safe_svg_text, write_text

STATS_DIR = ROOT / "assets" / "statistics"


def github_get(url):
    headers = {
        "Accept": "application/vnd.github+json",
        "User-Agent": "6SSB-Profile-System",
    }
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = f"Bearer {token}"

    request = Request(url, headers=headers)
    try:
        with urlopen(request, timeout=20) as response:
            return json.loads(response.read().decode("utf-8"))
    except HTTPError as error:
        remaining = error.headers.get("X-RateLimit-Remaining") if error.headers else None
        if error.code in (403, 429) and remaining == "0":
            raise RuntimeError("GitHub API rate limit exceeded. Set GITHUB_TOKEN and retry.") from error
        raise RuntimeError(f"GitHub API returned HTTP {error.code} for {url}") from error
    except URLError as error:
        raise RuntimeError(f"Network error contacting GitHub API: {error.reason}") from error


def render_github_stats_svg(username, user_data, theme):
    metrics = [
        ("PUBLIC REPOSITORIES", user_data.get("public_repos", 0), theme["electric_blue"]),
        ("FOLLOWERS", user_data.get("followers", 0), theme["neon_violet"]),
        ("FOLLOWING", user_data.get("following", 0), theme["crimson_red"]),
        ("PUBLIC GISTS", user_data.get("public_gists", 0), theme["electric_blue"]),
    ]
    positions = [125, 375, 625, 875]
    cards = []
    for (label, value, col), x in zip(metrics, positions):
        cards.append(
            f'<g transform="translate({x}, 0)">'
            f'<rect x="-95" y="44" width="190" height="74" rx="12" fill="{theme["deep_black"]}" stroke="{col}" stroke-opacity="0.55" stroke-width="1.2"/>'
            f'<text x="0" y="82" text-anchor="middle" fill="{theme["white"]}" font-size="28" font-weight="bold" font-family="Arial, sans-serif">{safe_svg_text(value)}</text>'
            f'<text x="0" y="104" text-anchor="middle" fill="{theme["muted"]}" font-size="10.5" letter-spacing="1" font-family="monospace">{safe_svg_text(label)}</text>'
            f"</g>"
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="150" viewBox="0 0 1000 150">
  <defs>
    <linearGradient id="gs-border" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{theme['electric_blue']}"/>
      <stop offset="50%" stop-color="{theme['neon_violet']}"/>
      <stop offset="100%" stop-color="{theme['crimson_red']}"/>
    </linearGradient>
  </defs>
  <rect x="2" y="2" width="996" height="146" rx="16" fill="{theme['dark_navy']}" stroke="url(#gs-border)" stroke-width="2"/>
  <text x="32" y="28" fill="{theme['muted']}" font-size="11" font-family="monospace">GITHUB // PUBLIC ACCOUNT STATISTICS</text>
  <text x="968" y="28" text-anchor="end" fill="{theme['electric_blue']}" font-size="11" font-family="monospace">@{safe_svg_text(username)}</text>
  {''.join(cards)}
  <text x="500" y="136" text-anchor="middle" fill="{theme['muted']}" font-size="9.5" font-family="monospace">SOURCE: GITHUB REST API (PUBLIC ACCOUNT DATA ONLY)</text>
</svg>"""


def render_activity_stats_svg(user_data, repos, theme):
    own_repos = [r for r in repos if not r.get("fork")]
    total_stars = sum(int(r.get("stargazers_count", 0)) for r in own_repos)
    created_at = str(user_data.get("created_at", ""))[:4] or "N/A"
    latest_push = max((str(r.get("pushed_at", ""))[:10] for r in own_repos if r.get("pushed_at")), default="N/A")

    rows = [
        ("ACCOUNT SINCE", created_at, theme["electric_blue"]),
        ("OWN PUBLIC REPOS", len(own_repos), theme["neon_violet"]),
        ("PUBLIC REPO STARS", total_stars, theme["crimson_red"]),
        ("LATEST PUBLIC PUSH", latest_push, theme["electric_blue"]),
    ]

    row_svg = []
    for idx, (label, val, col) in enumerate(rows):
        y = 64 + idx * 32
        row_svg.append(
            f'<rect x="24" y="{y - 16}" width="442" height="26" rx="8" fill="{theme["deep_black"]}" stroke="{col}" stroke-opacity="0.35"/>'
            f'<text x="38" y="{y + 1}" font-family="monospace" font-size="11" fill="{theme["muted"]}">{safe_svg_text(label)}</text>'
            f'<text x="452" y="{y + 1}" text-anchor="end" font-family="monospace" font-size="12" font-weight="bold" fill="{theme["white"]}">{safe_svg_text(val)}</text>'
        )

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="490" height="210" viewBox="0 0 490 210">
  <rect x="2" y="2" width="486" height="206" rx="16" fill="{theme['dark_navy']}" stroke="{theme['electric_blue']}" stroke-width="1.8"/>
  <text x="24" y="30" font-family="monospace" font-size="11.5" fill="{theme['electric_blue']}">ACCOUNT TELEMETRY // PUBLIC API</text>
  {''.join(row_svg)}
  <text x="24" y="194" font-family="monospace" font-size="9.5" fill="{theme['muted']}">Private contributions omitted (public REST API only).</text>
</svg>"""


def render_language_stats_svg(repos, theme):
    own_repos = [r for r in repos if not r.get("fork") and r.get("language")]
    counts = Counter(r["language"] for r in own_repos)
    total = sum(counts.values())
    top_langs = counts.most_common(5)

    palette = [
        theme["electric_blue"],
        theme["neon_violet"],
        theme["crimson_red"],
        theme["white"],
        theme["muted"],
    ]

    if total == 0:
        bars_svg = (
            f'<text x="24" y="100" font-family="monospace" font-size="12" fill="{theme["muted"]}">'
            "No primary languages detected in public non-fork repositories."
            "</text>"
        )
    else:
        items = []
        for idx, (lang, count) in enumerate(top_langs):
            pct = (count / total) * 100
            bar_w = max(8, int((pct / 100) * 270))
            col = palette[idx % len(palette)]
            y = 62 + idx * 27
            items.append(
                f'<text x="24" y="{y}" font-family="monospace" font-size="11.5" fill="{theme["white"]}">{safe_svg_text(lang)}</text>'
                f'<rect x="135" y="{y - 10}" width="270" height="10" rx="5" fill="{theme["deep_black"]}"/>'
                f'<rect x="135" y="{y - 10}" width="{bar_w}" height="10" rx="5" fill="{col}"/>'
                f'<text x="466" y="{y}" text-anchor="end" font-family="monospace" font-size="11" fill="{theme["muted"]}">{pct:.1f}%</text>'
            )
        bars_svg = "".join(items)

    return f"""<svg xmlns="http://www.w3.org/2000/svg" width="490" height="210" viewBox="0 0 490 210">
  <rect x="2" y="2" width="486" height="206" rx="16" fill="{theme['dark_navy']}" stroke="{theme['neon_violet']}" stroke-width="1.8"/>
  <text x="24" y="30" font-family="monospace" font-size="11.5" fill="{theme['neon_violet']}">PUBLIC REPOSITORY LANGUAGES ({total} REPOS)</text>
  {bars_svg}
  <text x="24" y="194" font-family="monospace" font-size="9.5" fill="{theme['muted']}">Calculated from primary language of public non-fork repos.</text>
</svg>"""


def main():
    profile = load_profile()
    theme = get_theme(profile)
    username = profile["identity"]["username"]

    print(f"Fetching public GitHub statistics for {username}...")
    user_data = github_get(f"https://api.github.com/users/{username}")
    repos = github_get(f"https://api.github.com/users/{username}/repos?per_page=100&sort=updated")

    write_text(STATS_DIR / "github-stats.svg", render_github_stats_svg(username, user_data, theme))
    write_text(STATS_DIR / "activity-stats.svg", render_activity_stats_svg(user_data, repos, theme))
    write_text(STATS_DIR / "language-stats.svg", render_language_stats_svg(repos, theme))
    print("Statistics SVGs generated successfully.")


if __name__ == "__main__":
    main()
