import math
import random
from PIL import Image, ImageDraw, ImageFilter
from utils import ROOT, get_theme, hex_to_rgb, load_font, load_profile, mix_color


def _save_gif(frames, output_path, duration_ms, colors=128):
    output_path.parent.mkdir(parents=True, exist_ok=True)
    # Build palette from a mid-motion frame so animated highlights are represented accurately.
    anchor = frames[len(frames) // 2].convert("P", palette=Image.Palette.ADAPTIVE, colors=colors)
    quantized = [f.quantize(palette=anchor, dither=Image.Dither.NONE) for f in frames]
    quantized[0].save(
        output_path,
        save_all=True,
        append_images=quantized[1:],
        duration=duration_ms,
        loop=0,
        optimize=True,
        disposal=2,
    )
    size_kb = output_path.stat().st_size / 1024
    print(f"Generated GIF: {output_path.name} ({len(frames)} frames, {size_kb:.1f} KB)")


def _draw_grid_bg(width, height, bg_rgb, grid_rgb, step=32):
    base = Image.new("RGBA", (width, height), (*bg_rgb, 255))
    draw = ImageDraw.Draw(base)
    for x in range(0, width, step):
        draw.line((x, 0, x, height), fill=(*grid_rgb, 255), width=1)
    for y in range(0, height, step):
        draw.line((0, y, width, y), fill=(*grid_rgb, 255), width=1)
    return base


def build_hero_gif(profile, c):
    w, h = 1200, 360
    frame_count = 32
    base = _draw_grid_bg(w, h, c["black"], c["grid"])

    glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    gdraw = ImageDraw.Draw(glow)
    gdraw.ellipse((280, 20, 920, 340), fill=(*c["blue"], 65))
    glow = glow.filter(ImageFilter.GaussianBlur(55))
    base.alpha_composite(glow)

    logo_font = load_font(108, bold=True)
    tag_font = load_font(17, mono=True)
    mono_font = load_font(12, mono=True)

    rng = random.Random(6)
    particles = [
        {
            "x": rng.uniform(20, w - 20),
            "y": rng.uniform(20, h - 20),
            "r": rng.choice([1, 2, 2]),
            "dx": rng.uniform(-16, 16),
            "dy": rng.uniform(10, 28),
            "color": rng.choice([c["blue"], c["violet"], c["red"], c["white"]]),
        }
        for _ in range(56)
    ]

    # Pre-render static text glow layer once
    text_glow = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    tg_draw = ImageDraw.Draw(text_glow)
    tg_draw.text((600, 160), "6SSB", font=logo_font, anchor="mm", fill=(*c["blue"], 140), stroke_width=4, stroke_fill=(*c["violet"], 90))
    text_glow = text_glow.filter(ImageFilter.GaussianBlur(12))
    base.alpha_composite(text_glow)

    frames = []
    tagline = profile["identity"]["tagline"]
    philosophy = profile["identity"]["philosophy"]

    for i in range(frame_count):
        t = i / frame_count
        frame = base.copy()
        overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
        odraw = ImageDraw.Draw(overlay)

        # Orbit ellipses
        for idx, col in enumerate([c["blue"], c["violet"], c["red"]]):
            orb = Image.new("RGBA", (w, h), (0, 0, 0, 0))
            orb_draw = ImageDraw.Draw(orb)
            orb_draw.ellipse(
                (215 + idx * 45, 72 + idx * 18, 985 - idx * 45, 288 - idx * 18),
                outline=(*col, 130 - idx * 20),
                width=2,
            )
            angle = math.degrees(t * math.tau + idx * 1.3) * (1 if idx % 2 == 0 else -1)
            orb = orb.rotate(angle, resample=Image.Resampling.BILINEAR, center=(600, 180))
            overlay.alpha_composite(orb)

        # Particles
        for p in particles:
            px = (p["x"] + math.sin(t * math.tau) * p["dx"]) % w
            py = (p["y"] - p["dy"] * t) % h
            odraw.ellipse((px - p["r"], py - p["r"], px + p["r"], py + p["r"]), fill=(*p["color"], 220))

        # Scan line
        scan_x = 260 + int(680 * (0.5 - 0.5 * math.cos(t * math.tau)))
        odraw.line((scan_x, 58, scan_x, 302), fill=(*c["blue"], 95), width=2)

        frame.alpha_composite(overlay)
        draw = ImageDraw.Draw(frame)

        # Corner HUD brackets & metadata
        for pts in [
            [(22, 58), (22, 22), (58, 22)],
            [(1142, 22), (1178, 22), (1178, 58)],
            [(22, 302), (22, 338), (58, 338)],
            [(1142, 338), (1178, 338), (1178, 302)],
        ]:
            draw.line(pts, fill=c["blue"], width=2)

        draw.text((48, 44), "IDENTITY // 6SSB_SYSTEM", font=mono_font, fill=c["muted"])
        draw.text((48, 62), "KERALA, INDIA", font=mono_font, fill=c["blue"])
        draw.text((48, 306), "BUILD_STATUS: ACTIVE", font=mono_font, fill=c["blue"])
        draw.text((1152, 44), "6SSB.VERCEL.APP", font=mono_font, anchor="ra", fill=c["muted"])
        draw.text((1152, 62), "HYBRID COSMIC // 3D UI", font=mono_font, anchor="ra", fill=c["violet"])
        draw.text((1152, 306), philosophy, font=mono_font, anchor="ra", fill=c["red"])

        draw.text((600, 160), "6SSB", font=logo_font, anchor="mm", fill=c["white"], stroke_width=1, stroke_fill=c["blue"])

        for x in range(420, 780):
            ratio = (x - 420) / 360
            bar_col = mix_color(c["blue"], c["violet"], ratio * 2) if ratio < 0.5 else mix_color(c["violet"], c["red"], (ratio - 0.5) * 2)
            draw.line((x, 214, x, 217), fill=bar_col)

        draw.text((600, 248), tagline, font=tag_font, anchor="mm", fill=c["white"])
        frames.append(frame.convert("RGB"))

    _save_gif(frames, ROOT / "assets" / "animations" / "hero.gif", duration_ms=75, colors=128)


def build_activity_gif(c):
    w, h = 1000, 240
    frame_count = 28
    base = _draw_grid_bg(w, h, c["navy"], c["grid"])
    draw_base = ImageDraw.Draw(base)
    draw_base.rounded_rectangle((2, 2, w - 3, h - 3), radius=16, outline=c["blue"], width=2)

    mono_font = load_font(12, mono=True)
    draw_base.text((34, 24), "TELEMETRY // DECORATIVE PULSE MATRIX (NOT LIVE GITHUB DATA)", font=mono_font, fill=c["muted"])
    draw_base.text((966, 24), "STREAM: NOMINAL", font=mono_font, anchor="ra", fill=c["blue"])
    draw_base.text((34, 208), "6SSB // CODE · BUILD · EXPERIMENT", font=mono_font, fill=c["muted"])
    draw_base.text((966, 208), "SIGNAL ACTIVE", font=mono_font, anchor="ra", fill=c["red"])

    rng = random.Random(42)
    cols, rows = 36, 6
    cell_seed = [[rng.random() for _ in range(rows)] for _ in range(cols)]
    frames = []

    for i in range(frame_count):
        t = i / frame_count
        wave_x = t * cols
        frame = base.copy()
        draw = ImageDraw.Draw(frame)

        for col in range(cols):
            for row in range(rows):
                x0 = 72 + col * 24
                y0 = 62 + row * 22
                dist = min(abs(col - wave_x), cols - abs(col - wave_x))
                energy = max(0.0, 1.0 - dist / 6.5)

                if cell_seed[col][row] < 0.25 and energy < 0.3:
                    col_fill = c["grid"]
                elif (col + row) % 5 == 0:
                    col_fill = mix_color(c["grid"], c["red"], 0.3 + energy * 0.7)
                elif (col + row) % 2 == 0:
                    col_fill = mix_color(c["grid"], c["violet"], 0.25 + energy * 0.75)
                else:
                    col_fill = mix_color(c["grid"], c["blue"], 0.25 + energy * 0.75)

                draw.rounded_rectangle((x0, y0, x0 + 16, y0 + 14), radius=3, fill=col_fill)

        frames.append(frame.convert("RGB"))

    _save_gif(frames, ROOT / "assets" / "animations" / "activity.gif", duration_ms=90, colors=96)


def build_skills_gif(c):
    w, h = 1000, 260
    frame_count = 30
    base = _draw_grid_bg(w, h, c["navy"], c["grid"])
    draw_base = ImageDraw.Draw(base)
    draw_base.rounded_rectangle((2, 2, w - 3, h - 3), radius=16, outline=c["violet"], width=2)

    nodes = [
        ("Python", 150, 74, c["blue"]),
        ("React", 325, 56, c["violet"]),
        ("Django", 500, 52, c["red"]),
        ("PostgreSQL", 680, 56, c["blue"]),
        ("MCP / AI", 850, 76, c["violet"]),
        ("JavaScript", 215, 198, c["violet"]),
        ("Vite", 410, 206, c["blue"]),
        ("Linux", 595, 204, c["red"]),
        ("Git & Security", 790, 194, c["blue"]),
    ]

    node_font = load_font(12, bold=True, mono=True)
    core_font = load_font(18, bold=True)

    for _, nx, ny, col in nodes:
        draw_base.line((500, 130, nx, ny), fill=mix_color(c["grid"], col, 0.55), width=2)

    frames = []
    for i in range(frame_count):
        t = i / frame_count
        frame = base.copy()
        draw = ImageDraw.Draw(frame)

        # Travelling packets along edges
        for idx, (_, nx, ny, col) in enumerate(nodes):
            phase = (t + idx * 0.11) % 1.0
            px = 500 + (nx - 500) * phase
            py = 130 + (ny - 130) * phase
            draw.ellipse((px - 4, py - 4, px + 4, py + 4), fill=c["white"], outline=col, width=1)

        # Core node
        pulse_r = 38 + int(4 * math.sin(t * math.tau))
        draw.ellipse((500 - pulse_r, 130 - pulse_r, 500 + pulse_r, 130 + pulse_r), fill=c["black"], outline=c["blue"], width=3)
        draw.text((500, 130), "6SSB", font=core_font, anchor="mm", fill=c["white"])

        # Tech pills
        for label, nx, ny, col in nodes:
            draw.rounded_rectangle((nx - 62, ny - 18, nx + 62, ny + 18), radius=14, fill=c["black"], outline=col, width=2)
            draw.text((nx, ny), label, font=node_font, anchor="mm", fill=c["white"])

        frames.append(frame.convert("RGB"))

    _save_gif(frames, ROOT / "assets" / "animations" / "skills.gif", duration_ms=85, colors=96)


def build_projects_gif(profile, c):
    w, h = 1000, 300
    frame_count = 30
    base = _draw_grid_bg(w, h, c["navy"], c["grid"])
    draw_base = ImageDraw.Draw(base)
    draw_base.rounded_rectangle((2, 2, w - 3, h - 3), radius=16, outline=c["blue"], width=2)

    coords = [
        (185, 84),
        (500, 68),
        (815, 84),
        (185, 224),
        (500, 238),
        (815, 224),
    ]
    projects = profile.get("projects", [])
    title_font = load_font(14, bold=True)
    status_font = load_font(10, bold=True, mono=True)
    core_font = load_font(11, bold=True, mono=True)

    for idx, (px, py) in enumerate(coords):
        col = hex_to_rgb(projects[idx]["badge_color"]) if idx < len(projects) else c["blue"]
        draw_base.line((500, 152, px, py), fill=mix_color(c["grid"], col, 0.6), width=2)

    frames = []
    for i in range(frame_count):
        t = i / frame_count
        frame = base.copy()
        draw = ImageDraw.Draw(frame)

        for idx, (px, py) in enumerate(coords):
            if idx >= len(projects):
                continue
            col = hex_to_rgb(projects[idx]["badge_color"])
            phase = (t + idx * 0.16) % 1.0
            ex = 500 + (px - 500) * phase
            ey = 152 + (py - 152) * phase
            draw.ellipse((ex - 4, ey - 4, ex + 4, ey + 4), fill=c["white"], outline=col, width=1)

        core_r = 22 + int(3 * math.sin(t * math.tau))
        draw.ellipse((500 - core_r, 152 - core_r, 500 + core_r, 152 + core_r), fill=c["black"], outline=c["white"], width=2)
        draw.text((500, 152), "CORE", font=core_font, anchor="mm", fill=c["white"])

        for project, (px, py) in zip(projects, coords):
            col = hex_to_rgb(project["badge_color"])
            draw.rounded_rectangle((px - 118, py - 28, px + 118, py + 28), radius=12, fill=c["black"], outline=col, width=2)
            draw.text((px, py - 8), project["name"], font=title_font, anchor="mm", fill=c["white"])
            draw.text((px, py + 12), project["status"], font=status_font, anchor="mm", fill=col)

        frames.append(frame.convert("RGB"))

    _save_gif(frames, ROOT / "assets" / "animations" / "projects.gif", duration_ms=85, colors=96)


def build_terminal_gif(profile, c):
    w, h = 900, 260
    frame_count = 36
    base = Image.new("RGBA", (w, h), (*c["black"], 255))
    draw_base = ImageDraw.Draw(base)
    draw_base.rounded_rectangle((2, 2, w - 3, h - 3), radius=14, outline=c["blue"], width=2)
    draw_base.rounded_rectangle((2, 2, w - 3, 38), radius=14, fill=c["navy"])
    draw_base.ellipse((22, 14, 34, 26), fill=c["red"])
    draw_base.ellipse((42, 14, 54, 26), fill=c["violet"])
    draw_base.ellipse((62, 14, 74, 26), fill=c["blue"])

    mono_sm = load_font(12, mono=True)
    mono_lg = load_font(14, mono=True)
    draw_base.text((450, 20), "6ssb@kerala:~ (simulated developer console)", font=mono_sm, anchor="mm", fill=c["muted"])

    lines = [
        ("$ whoami", c["blue"]),
        ("6SSB — Developer · Builder · Experimenter (Kerala, India)", c["white"]),
        ("$ cat stack.txt", c["violet"]),
        ("Python · React · Vite · Django · PostgreSQL · MCP · Web Security", c["muted"]),
        ('$ echo "$PHILOSOPHY"', c["red"]),
        (f"{profile['identity']['philosophy']} // {profile['identity']['tagline']}", c["white"]),
    ]

    full_chars = sum(len(text) for text, _ in lines)
    frames = []

    for i in range(frame_count):
        progress = min(1.0, i / (frame_count - 10))
        visible_budget = int(full_chars * progress)
        frame = base.copy()
        draw = ImageDraw.Draw(frame)

        y = 64
        cursor_x, cursor_y = 32, y
        remaining = visible_budget

        for idx, (text, color) in enumerate(lines):
            if remaining <= 0:
                break
            shown = text[:remaining]
            draw.text((32, y), shown, font=mono_lg, fill=color)
            bbox = draw.textbbox((32, y), shown, font=mono_lg)
            cursor_x = bbox[2] + 4
            cursor_y = y + 2
            remaining -= len(text)
            y += 32 if idx % 2 == 1 else 24

        # Blinking cursor
        if i % 4 < 2:
            draw.rectangle((cursor_x, cursor_y, cursor_x + 9, cursor_y + 16), fill=c["blue"])

        frames.append(frame.convert("RGB"))

    _save_gif(frames, ROOT / "assets" / "animations" / "terminal.gif", duration_ms=90, colors=64)


def build_all_gifs():
    profile = load_profile()
    theme = get_theme(profile)
    c = {
        "black": hex_to_rgb(theme["deep_black"]),
        "navy": hex_to_rgb(theme["dark_navy"]),
        "blue": hex_to_rgb(theme["electric_blue"]),
        "violet": hex_to_rgb(theme["neon_violet"]),
        "red": hex_to_rgb(theme["crimson_red"]),
        "white": hex_to_rgb(theme["white"]),
        "muted": hex_to_rgb(theme["muted"]),
        "grid": hex_to_rgb(theme["grid"]),
    }

    build_hero_gif(profile, c)
    build_activity_gif(c)
    build_skills_gif(c)
    build_projects_gif(profile, c)
    build_terminal_gif(profile, c)
