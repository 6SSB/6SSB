from pathlib import Path
import random
from utils import ROOT, get_theme, load_profile, safe_svg_text, write_text


def _cosmic_defs(theme, uid):
    return f"""  <defs>
    <linearGradient id="{uid}-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{theme['deep_black']}"/>
      <stop offset="55%" stop-color="{theme['dark_navy']}"/>
      <stop offset="100%" stop-color="{theme['deep_black']}"/>
    </linearGradient>
    <linearGradient id="{uid}-energy" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="{theme['electric_blue']}"/>
      <stop offset="50%" stop-color="{theme['neon_violet']}"/>
      <stop offset="100%" stop-color="{theme['crimson_red']}"/>
    </linearGradient>
    <radialGradient id="{uid}-glow" cx="50%" cy="50%" r="55%">
      <stop offset="0%" stop-color="{theme['electric_blue']}" stop-opacity="0.32"/>
      <stop offset="55%" stop-color="{theme['neon_violet']}" stop-opacity="0.12"/>
      <stop offset="100%" stop-color="{theme['deep_black']}" stop-opacity="0"/>
    </radialGradient>
    <pattern id="{uid}-grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M32 0H0V32" fill="none" stroke="{theme['grid']}" stroke-width="1" stroke-opacity="0.7"/>
    </pattern>
  </defs>"""


def _particle_nodes(width, height, count, seed, theme):
    rng = random.Random(seed)
    colors = [theme["electric_blue"], theme["neon_violet"], theme["crimson_red"], theme["white"]]
    parts = []
    for idx in range(count):
        cx = rng.randint(24, width - 24)
        cy = rng.randint(18, height - 18)
        r = rng.choice([1.2, 1.6, 2.0, 2.5])
        color = colors[idx % len(colors)]
        dur = f"{2.6 + (idx % 5) * 0.7:.1f}s"
        dy = -10 if idx % 2 == 0 else 10
        parts.append(
            f'<circle cx="{cx}" cy="{cy}" r="{r}" fill="{color}" opacity="0.75">'
            f'<animate attributeName="cy" values="{cy};{cy + dy};{cy}" dur="{dur}" repeatCount="indefinite"/>'
            f'<animate attributeName="opacity" values="0.25;0.95;0.25" dur="{dur}" repeatCount="indefinite"/>'
            f"</circle>"
        )
    return "\n  ".join(parts)


def build_backgrounds(theme):
    bg_dir = ROOT / "assets" / "backgrounds"

    cosmic_grid = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400">
{_cosmic_defs(theme, 'cg')}
  <rect width="1200" height="400" fill="url(#cg-bg)"/>
  <rect width="1200" height="400" fill="url(#cg-grid)"/>
  <ellipse cx="600" cy="200" rx="520" ry="180" fill="url(#cg-glow)"/>
  <line x1="0" y1="200" x2="1200" y2="200" stroke="{theme['electric_blue']}" stroke-opacity="0.22" stroke-dasharray="6 8"/>
  <line x1="600" y1="0" x2="600" y2="400" stroke="{theme['neon_violet']}" stroke-opacity="0.18" stroke-dasharray="4 8"/>
</svg>"""
    write_text(bg_dir / "cosmic-grid.svg", cosmic_grid)

    particle_field = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400">
{_cosmic_defs(theme, 'pf')}
  <rect width="1200" height="400" fill="url(#pf-bg)"/>
  <ellipse cx="320" cy="140" rx="340" ry="150" fill="url(#pf-glow)"/>
  <ellipse cx="880" cy="260" rx="360" ry="150" fill="url(#pf-glow)"/>
  {_particle_nodes(1200, 400, 68, 6, theme)}
</svg>"""
    write_text(bg_dir / "particle-field.svg", particle_field)

    orbital_bg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="400" viewBox="0 0 1200 400">
{_cosmic_defs(theme, 'ob')}
  <rect width="1200" height="400" fill="url(#ob-bg)"/>
  <rect width="1200" height="400" fill="url(#ob-grid)"/>
  <ellipse cx="600" cy="200" rx="460" ry="170" fill="url(#ob-glow)"/>
  <g fill="none" stroke="url(#ob-energy)">
    <ellipse cx="600" cy="200" rx="430" ry="118" stroke-width="1.6" stroke-opacity="0.55" transform="rotate(-10 600 200)"/>
    <ellipse cx="600" cy="200" rx="350" ry="92" stroke-width="1.3" stroke-opacity="0.45" transform="rotate(10 600 200)"/>
    <circle cx="600" cy="200" r="145" stroke-width="1" stroke-dasharray="8 6" stroke-opacity="0.35"/>
  </g>
</svg>"""
    write_text(bg_dir / "orbital-background.svg", orbital_bg)


def build_icons(theme):
    icons_dir = ROOT / "assets" / "icons"
    specs = {
        "python": (theme["electric_blue"], "PY", "M22 18h14a6 6 0 0 1 6 6v8H28a6 6 0 0 0-6 6v8H18a6 6 0 0 1-6-6v-8h16"),
        "javascript": (theme["neon_violet"], "JS", "M20 20v18a6 6 0 0 1-6 6M34 24c0-3 3-4 6-4s6 1 6 4-4 5-6 6-6 3-6 7 3 5 6 5 6-2 6-5"),
        "react": (theme["electric_blue"], "RE", "M32 32m-4 0a4 4 0 1 0 8 0a4 4 0 1 0 -8 0"),
        "django": (theme["crimson_red"], "DJ", "M26 16v28c0 4-3 6-7 6M38 22v18c0 5-2 8-6 9"),
        "postgresql": (theme["electric_blue"], "PG", "M18 24c0-5 28-5 28 0v16c0 5-28 5-28 0zM18 24c0 5 28 5 28 0"),
        "vite": (theme["neon_violet"], "VT", "M16 18l16 30 16-30-16 6z"),
        "mcp": (theme["crimson_red"], "MC", "M16 44V20l16 14 16-14v24"),
        "linux": (theme["white"], "LX", "M32 16c6 0 10 5 10 12 0 8 4 14 4 18H18c0-4 4-10 4-18 0-7 4-12 10-12z"),
        "git": (theme["crimson_red"], "GT", "M22 18v28M22 26l16 10M38 18v28"),
        "security": (theme["electric_blue"], "SC", "M32 14l16 6v12c0 11-7 17-16 20-9-3-16-9-16-20V20z"),
    }

    for name, (accent, badge, path_d) in specs.items():
        extra = ""
        if name == "react":
            extra = (
                f'<ellipse cx="32" cy="32" rx="19" ry="7.5" fill="none" stroke="{accent}" stroke-width="2"/>'
                f'<ellipse cx="32" cy="32" rx="19" ry="7.5" fill="none" stroke="{theme["neon_violet"]}" stroke-width="2" transform="rotate(60 32 32)"/>'
                f'<ellipse cx="32" cy="32" rx="19" ry="7.5" fill="none" stroke="{theme["crimson_red"]}" stroke-width="2" transform="rotate(-60 32 32)"/>'
            )
        svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64">
  <rect x="2" y="2" width="60" height="60" rx="14" fill="{theme['dark_navy']}" stroke="{accent}" stroke-width="2"/>
  {extra}
  <path d="{path_d}" fill="none" stroke="{theme['white']}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="54" y="56" text-anchor="end" font-family="monospace" font-size="9" font-weight="bold" fill="{accent}">{badge}</text>
</svg>"""
        write_text(icons_dir / f"{name}.svg", svg)


def build_project_cards(profile, theme):
    projects_dir = ROOT / "assets" / "projects"
    for project in profile.get("projects", []):
        uid = f"prj-{project['id']}"
        accent = project.get("badge_color", theme["electric_blue"])
        name = safe_svg_text(project["name"])
        status = safe_svg_text(project["status"])
        purpose = safe_svg_text(project["purpose"])
        details = safe_svg_text(project["details"])
        if len(details) > 74:
            details = details[:71] + "..."
        techs = project.get("technologies", [])[:4]

        pills = []
        px = 28
        for tech in techs:
            label = safe_svg_text(tech)
            pw = max(62, len(tech) * 8 + 22)
            pills.append(
                f'<rect x="{px}" y="156" width="{pw}" height="24" rx="12" fill="{theme["deep_black"]}" stroke="{accent}" stroke-opacity="0.65" stroke-width="1"/>'
                f'<text x="{px + pw / 2}" y="172" text-anchor="middle" font-family="monospace" font-size="11" fill="{theme["white"]}">{label}</text>'
            )
            px += pw + 10

        status_w = max(110, len(project["status"]) * 7.6 + 24)
        svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="600" height="205" viewBox="0 0 600 205">
{_cosmic_defs(theme, uid)}
  <rect x="2" y="2" width="596" height="201" rx="18" fill="url(#{uid}-bg)" stroke="{accent}" stroke-width="1.8" stroke-opacity="0.85"/>
  <rect x="2" y="2" width="596" height="201" rx="18" fill="url(#{uid}-grid)" opacity="0.45"/>
  <circle cx="535" cy="52" r="78" fill="url(#{uid}-glow)"/>
  <text x="28" y="34" font-family="monospace" font-size="11" letter-spacing="2" fill="{theme['muted']}">PROJECT // {safe_svg_text(project['number'])}</text>
  <rect x="{572 - status_w}" y="18" width="{status_w}" height="24" rx="12" fill="{theme['deep_black']}" stroke="{accent}" stroke-width="1.2"/>
  <circle cx="{572 - status_w + 13}" cy="30" r="3.5" fill="{accent}"/>
  <text x="{572 - status_w + 23}" y="34" font-family="monospace" font-size="10.5" font-weight="bold" fill="{theme['white']}">{status}</text>
  <text x="28" y="76" font-family="Arial, sans-serif" font-size="25" font-weight="bold" fill="{theme['white']}">{name}</text>
  <text x="28" y="106" font-family="Arial, sans-serif" font-size="13.5" fill="{theme['muted']}">{purpose}</text>
  <text x="28" y="130" font-family="monospace" font-size="11" fill="{accent}">{details}</text>
  {''.join(pills)}
</svg>"""
        card_name = Path(project["card_asset"]).name
        write_text(projects_dir / card_name, svg)


def build_animated_svgs(profile, theme):
    anim_dir = ROOT / "assets" / "animations"
    tagline = safe_svg_text(profile["identity"]["tagline"])
    philosophy = safe_svg_text(profile["identity"]["philosophy"])

    # A. Hero SVG (1200 x 360)
    hero_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="360" viewBox="0 0 1200 360">
{_cosmic_defs(theme, 'hero')}
  <rect width="1200" height="360" fill="url(#hero-bg)"/>
  <rect width="1200" height="360" fill="url(#hero-grid)"/>
  <ellipse cx="600" cy="180" rx="450" ry="185" fill="url(#hero-glow)"/>
  {_particle_nodes(1200, 360, 42, 6, theme)}
  <g fill="none" stroke="url(#hero-energy)">
    <ellipse cx="600" cy="180" rx="395" ry="102" stroke-width="2" stroke-opacity="0.65">
      <animateTransform attributeName="transform" type="rotate" from="-12 600 180" to="348 600 180" dur="22s" repeatCount="indefinite"/>
    </ellipse>
    <ellipse cx="600" cy="180" rx="330" ry="78" stroke-width="1.5" stroke-opacity="0.55" stroke-dasharray="12 8">
      <animateTransform attributeName="transform" type="rotate" from="372 600 180" to="12 600 180" dur="16s" repeatCount="indefinite"/>
    </ellipse>
    <circle cx="600" cy="180" r="138" stroke-width="1.2" stroke-opacity="0.45"/>
  </g>
  <line x1="260" y1="60" x2="260" y2="300" stroke="{theme['electric_blue']}" stroke-width="2" stroke-opacity="0.45">
    <animate attributeName="x1" values="260;940;260" dur="6s" repeatCount="indefinite"/>
    <animate attributeName="x2" values="260;940;260" dur="6s" repeatCount="indefinite"/>
  </line>
  <g fill="{theme['muted']}" font-family="monospace" font-size="11.5">
    <text x="48" y="54">IDENTITY // 6SSB_SYSTEM</text>
    <text x="48" y="74" fill="{theme['electric_blue']}">KERALA, INDIA</text>
    <text x="48" y="316" fill="{theme['electric_blue']}">BUILD_STATUS: ACTIVE</text>
    <text x="1152" y="54" text-anchor="end">6SSB.VERCEL.APP</text>
    <text x="1152" y="74" text-anchor="end" fill="{theme['neon_violet']}">HYBRID COSMIC // 3D UI</text>
    <text x="1152" y="316" text-anchor="end" fill="{theme['crimson_red']}">{philosophy}</text>
  </g>
  <text x="600" y="190" text-anchor="middle" font-family="Arial, sans-serif" font-size="112" font-weight="900" letter-spacing="10" fill="url(#hero-energy)" opacity="0.38">6SSB</text>
  <text x="600" y="186" text-anchor="middle" font-family="Arial, sans-serif" font-size="112" font-weight="900" letter-spacing="10" fill="{theme['white']}">6SSB</text>
  <rect x="420" y="214" width="360" height="3.5" rx="2" fill="url(#hero-energy)"/>
  <text x="600" y="256" text-anchor="middle" font-family="monospace" font-size="17" letter-spacing="5" fill="{theme['white']}">{tagline}</text>
  <g fill="none" stroke="{theme['electric_blue']}" stroke-width="2">
    <path d="M22 60V22H60"/><path d="M1140 22H1178V60"/><path d="M22 300V338H60"/><path d="M1140 338H1178V300"/>
  </g>
</svg>"""
    write_text(anim_dir / "hero.svg", hero_svg)

    # B. Activity SVG (1000 x 240)
    cells = []
    rng = random.Random(606)
    cell_colors = [theme["grid"], theme["electric_blue"], theme["neon_violet"], theme["crimson_red"]]
    for col in range(36):
        for row in range(6):
            cx = 72 + col * 24
            cy = 68 + row * 22
            c = cell_colors[(col + row) % len(cell_colors)] if rng.random() > 0.38 else theme["grid"]
            delay = f"{((col * 0.08 + row * 0.12) % 2.4):.2f}s"
            cells.append(
                f'<rect x="{cx}" y="{cy}" width="16" height="14" rx="3.5" fill="{c}" opacity="0.3">'
                f'<animate attributeName="opacity" values="0.22;0.92;0.22" dur="2.6s" begin="{delay}" repeatCount="indefinite"/>'
                f"</rect>"
            )
    activity_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="240" viewBox="0 0 1000 240">
{_cosmic_defs(theme, 'act')}
  <rect x="2" y="2" width="996" height="236" rx="18" fill="url(#act-bg)" stroke="url(#act-energy)" stroke-width="1.8"/>
  <text x="38" y="38" font-family="monospace" font-size="12" fill="{theme['muted']}">TELEMETRY // DECORATIVE PULSE MATRIX (NOT LIVE GITHUB DATA)</text>
  <text x="962" y="38" text-anchor="end" font-family="monospace" font-size="12" fill="{theme['electric_blue']}">STREAM: NOMINAL</text>
  {''.join(cells)}
  <rect x="72" y="62" width="36" height="140" rx="6" fill="url(#act-energy)" opacity="0.16">
    <animate attributeName="x" values="72;900;72" dur="5.2s" repeatCount="indefinite"/>
  </rect>
  <text x="38" y="218" font-family="monospace" font-size="11" fill="{theme['muted']}">6SSB // CODE · BUILD · EXPERIMENT</text>
  <text x="962" y="218" text-anchor="end" font-family="monospace" font-size="11" fill="{theme['crimson_red']}">SIGNAL ACTIVE</text>
</svg>"""
    write_text(anim_dir / "activity.svg", activity_svg)

    # C. Skills SVG (1000 x 260)
    tech_nodes = [
        ("Python", 150, 82, theme["electric_blue"]),
        ("React", 320, 62, theme["neon_violet"]),
        ("Django", 495, 76, theme["crimson_red"]),
        ("PostgreSQL", 685, 64, theme["electric_blue"]),
        ("MCP / AI", 855, 84, theme["neon_violet"]),
        ("JavaScript", 225, 190, theme["neon_violet"]),
        ("Vite", 410, 198, theme["electric_blue"]),
        ("Linux", 595, 194, theme["crimson_red"]),
        ("Git & Security", 790, 188, theme["electric_blue"]),
    ]
    links = [
        (500, 130, x, y, c) for _, x, y, c in tech_nodes
    ]
    link_svg = "\n  ".join(
        f'<line x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}" stroke="{c}" stroke-opacity="0.48" stroke-width="1.5" stroke-dasharray="5 4"/>'
        for x1, y1, x2, y2, c in links
    )
    node_svg = "\n  ".join(
        f'<g><rect x="{x - 62}" y="{y - 18}" width="124" height="36" rx="18" fill="{theme["dark_navy"]}" stroke="{c}" stroke-width="1.6"/>'
        f'<text x="{x}" y="{y + 5}" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="bold" fill="{theme["white"]}">{safe_svg_text(label)}</text></g>'
        for label, x, y, c in tech_nodes
    )
    skills_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="260" viewBox="0 0 1000 260">
{_cosmic_defs(theme, 'sk')}
  <rect x="2" y="2" width="996" height="256" rx="18" fill="url(#sk-bg)" stroke="url(#sk-energy)" stroke-width="1.8"/>
  <rect x="2" y="2" width="996" height="256" rx="18" fill="url(#sk-grid)" opacity="0.45"/>
  <ellipse cx="500" cy="130" rx="340" ry="110" fill="url(#sk-glow)"/>
  {link_svg}
  <circle cx="500" cy="130" r="42" fill="{theme['deep_black']}" stroke="url(#sk-energy)" stroke-width="2.4">
    <animate attributeName="r" values="40;44;40" dur="3s" repeatCount="indefinite"/>
  </circle>
  <text x="500" y="135" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" font-weight="bold" fill="{theme['white']}">6SSB</text>
  {node_svg}
</svg>"""
    write_text(anim_dir / "skills.svg", skills_svg)

    # D. Projects Constellation SVG (1000 x 300)
    prj_coords = [
        (185, 92),
        (500, 74),
        (815, 92),
        (185, 222),
        (500, 236),
        (815, 222),
    ]
    prj_links = "\n  ".join(
        f'<line x1="500" y1="154" x2="{px}" y2="{py}" stroke="url(#pr-energy)" stroke-width="1.6" stroke-opacity="0.55"/>'
        for px, py in prj_coords
    )
    prj_nodes = []
    for project, (px, py) in zip(profile.get("projects", []), prj_coords):
        col = project.get("badge_color", theme["electric_blue"])
        prj_nodes.append(
            f'<g><rect x="{px - 115}" y="{py - 28}" width="230" height="56" rx="14" fill="{theme["dark_navy"]}" stroke="{col}" stroke-width="1.8"/>'
            f'<text x="{px}" y="{py - 4}" text-anchor="middle" font-family="Arial, sans-serif" font-size="14" font-weight="bold" fill="{theme["white"]}">{safe_svg_text(project["name"])}</text>'
            f'<text x="{px}" y="{py + 16}" text-anchor="middle" font-family="monospace" font-size="10.5" fill="{col}">{safe_svg_text(project["status"])}</text></g>'
        )
    projects_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="300" viewBox="0 0 1000 300">
{_cosmic_defs(theme, 'pr')}
  <rect x="2" y="2" width="996" height="296" rx="18" fill="url(#pr-bg)" stroke="url(#pr-energy)" stroke-width="1.8"/>
  <rect x="2" y="2" width="996" height="296" rx="18" fill="url(#pr-grid)" opacity="0.4"/>
  <ellipse cx="500" cy="154" rx="380" ry="120" fill="url(#pr-glow)"/>
  {prj_links}
  <circle cx="500" cy="154" r="24" fill="{theme['deep_black']}" stroke="{theme['white']}" stroke-width="2">
    <animate attributeName="r" values="22;27;22" dur="3.2s" repeatCount="indefinite"/>
  </circle>
  <text x="500" y="159" text-anchor="middle" font-family="monospace" font-size="11" font-weight="bold" fill="{theme['white']}">CORE</text>
  {''.join(prj_nodes)}
</svg>"""
    write_text(anim_dir / "projects.svg", projects_svg)

    # E. Terminal SVG (900 x 260)
    terminal_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="900" height="260" viewBox="0 0 900 260">
{_cosmic_defs(theme, 'trm')}
  <rect x="2" y="2" width="896" height="256" rx="16" fill="{theme['deep_black']}" stroke="url(#trm-energy)" stroke-width="1.8"/>
  <rect x="2" y="2" width="896" height="38" rx="16" fill="{theme['dark_navy']}"/>
  <circle cx="28" cy="21" r="6" fill="{theme['crimson_red']}"/>
  <circle cx="48" cy="21" r="6" fill="{theme['neon_violet']}"/>
  <circle cx="68" cy="21" r="6" fill="{theme['electric_blue']}"/>
  <text x="450" y="25" text-anchor="middle" font-family="monospace" font-size="12" fill="{theme['muted']}">6ssb@kerala:~ (simulated developer console)</text>
  <g font-family="monospace" font-size="14">
    <text x="32" y="78" fill="{theme['electric_blue']}">$ whoami</text>
    <text x="32" y="102" fill="{theme['white']}">6SSB — Developer · Builder · Experimenter (Kerala, India)</text>
    <text x="32" y="136" fill="{theme['neon_violet']}">$ cat stack.txt</text>
    <text x="32" y="160" fill="{theme['muted']}">Python · React · Vite · Django · PostgreSQL · MCP · Web Security</text>
    <text x="32" y="194" fill="{theme['crimson_red']}">$ echo "$PHILOSOPHY"</text>
    <text x="32" y="218" fill="{theme['white']}">{philosophy} // {tagline}</text>
  </g>
  <rect x="492" y="205" width="10" height="16" fill="{theme['electric_blue']}">
    <animate attributeName="opacity" values="1;0;1" dur="1s" repeatCount="indefinite"/>
  </rect>
</svg>"""
    write_text(anim_dir / "terminal.svg", terminal_svg)

    # F. Footer SVG (1200 x 180)
    footer_svg = f"""<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="180" viewBox="0 0 1200 180">
{_cosmic_defs(theme, 'ftr')}
  <rect x="2" y="2" width="1196" height="176" rx="18" fill="url(#ftr-bg)" stroke="url(#ftr-energy)" stroke-width="1.8"/>
  <rect x="2" y="2" width="1196" height="176" rx="18" fill="url(#ftr-grid)" opacity="0.45"/>
  <ellipse cx="600" cy="90" rx="440" ry="75" fill="url(#ftr-glow)"/>
  {_particle_nodes(1200, 180, 32, 66, theme)}
  <ellipse cx="600" cy="90" rx="340" ry="52" fill="none" stroke="url(#ftr-energy)" stroke-width="1.4" stroke-opacity="0.55">
    <animateTransform attributeName="transform" type="rotate" from="-4 600 90" to="356 600 90" dur="20s" repeatCount="indefinite"/>
  </ellipse>
  <text x="600" y="84" text-anchor="middle" font-family="Arial, sans-serif" font-size="38" font-weight="900" letter-spacing="8" fill="{theme['white']}">6SSB</text>
  <rect x="470" y="98" width="260" height="2.5" rx="1.5" fill="url(#ftr-energy)"/>
  <text x="600" y="126" text-anchor="middle" font-family="monospace" font-size="13.5" letter-spacing="4" fill="{theme['muted']}">{tagline}</text>
  <text x="600" y="154" text-anchor="middle" font-family="monospace" font-size="11" fill="{theme['electric_blue']}">{philosophy} • 6ssb.vercel.app</text>
</svg>"""
    write_text(anim_dir / "footer.svg", footer_svg)


def build_all_svgs():
    profile = load_profile()
    theme = get_theme(profile)
    build_backgrounds(theme)
    build_icons(theme)
    build_project_cards(profile, theme)
    build_animated_svgs(profile, theme)
    print("All SVG backgrounds, icons, project cards, and animations generated.")
