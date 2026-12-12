
from pathlib import Path
import math
import random

from PIL import Image, ImageDraw, ImageFont, ImageFilter


ROOT = Path(__file__).resolve().parent.parent
OUTPUT = ROOT / "assets" / "animations" / "hero.gif"

WIDTH = 1200
HEIGHT = 360

FRAME_COUNT = 48
FRAME_DURATION = 80

BG = (8, 11, 24)
BLUE = (82, 107, 255)
VIOLET = (130, 85, 217)
RED = (240, 68, 104)
WHITE = (255, 255, 255)

random.seed(6)


def load_font(size, bold=False):
    candidates = (
        [
            "C:/Windows/Fonts/arialbd.ttf",
            "C:/Windows/Fonts/segoeuib.ttf",
        ]
        if bold else
        [
            "C:/Windows/Fonts/arial.ttf",
            "C:/Windows/Fonts/segoeui.ttf",
        ]
    )

    candidates += [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
        if bold else
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
    ]

    for candidate in candidates:
        try:
            return ImageFont.truetype(candidate, size)
        except OSError:
            continue

    return ImageFont.load_default()


LOGO_FONT = load_font(112, bold=True)
SMALL_FONT = load_font(12)
TAGLINE_FONT = load_font(17)

PARTICLES = [
    {
        "x": random.uniform(0, WIDTH),
        "y": random.uniform(0, HEIGHT),
        "radius": random.choice([1, 2, 2, 3]),
        "speed": random.uniform(8, 24),
        "phase": random.uniform(0, math.tau),
        "color": random.choice([BLUE, VIOLET, RED]),
    }
    for _ in range(85)
]


def mix_color(a, b, amount):
    return tuple(
        int(a[i] + (b[i] - a[i]) * amount)
        for i in range(3)
    )


def draw_background(image):
    draw = ImageDraw.Draw(image)

    draw.rectangle(
        (0, 0, WIDTH, HEIGHT),
        fill=BG
    )

    # Technical grid
    for x in range(0, WIDTH, 32):
        draw.line(
            (x, 0, x, HEIGHT),
            fill=(20, 27, 51),
            width=1
        )

    for y in range(0, HEIGHT, 32):
        draw.line(
            (0, y, WIDTH, y),
            fill=(20, 27, 51),
            width=1
        )


def draw_atmosphere(image, frame):
    glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(glow)

    pulse = (math.sin(frame / FRAME_COUNT * math.tau) + 1) / 2
    alpha = int(35 + pulse * 35)

    draw.ellipse(
        (270, 20, 930, 340),
        fill=(*BLUE, alpha)
    )

    glow = glow.filter(ImageFilter.GaussianBlur(75))
    image.alpha_composite(glow)


def draw_particles(image, frame):
    draw = ImageDraw.Draw(image)

    progress = frame / FRAME_COUNT

    for particle in PARTICLES:
        x = (
            particle["x"]
            + math.sin(progress * math.tau + particle["phase"]) * 24
        )

        y = (
            particle["y"]
            - particle["speed"] * progress
        ) % HEIGHT

        radius = particle["radius"]
        color = particle["color"]

        draw.ellipse(
            (x - radius, y - radius, x + radius, y + radius),
            fill=color
        )


def draw_orbits(image, frame):
    overlay = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    progress = frame / FRAME_COUNT
    angle = progress * math.tau

    for index, color in enumerate([BLUE, VIOLET, RED]):
        rotation = math.degrees(angle + index * 1.4)

        ellipse = Image.new(
            "RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0)
        )
        ellipse_draw = ImageDraw.Draw(ellipse)

        ellipse_draw.ellipse(
            (210 + index * 35, 75 + index * 15,
             990 - index * 35, 285 - index * 15),
            outline=(*color, 105 - index * 15),
            width=2
        )

        ellipse = ellipse.rotate(
            rotation,
            resample=Image.Resampling.BICUBIC,
            center=(600, 180)
        )

        overlay.alpha_composite(ellipse)

    image.alpha_composite(overlay)


def draw_interface(image, frame):
    draw = ImageDraw.Draw(image)

    draw.text(
        (55, 48),
        "IDENTITY_SYSTEM / 001",
        font=SMALL_FONT,
        fill=(154, 169, 217)
    )

    draw.text(
        (55, 68),
        "DEVELOPER_PROFILE",
        font=SMALL_FONT,
        fill=(115, 133, 190)
    )

    draw.text(
        (55, 305),
        "BUILD_STATUS: ACTIVE",
        font=SMALL_FONT,
        fill=BLUE
    )

    draw.text(
        (950, 48),
        "CORE // 6SSB",
        font=SMALL_FONT,
        fill=(154, 169, 217)
    )

    draw.text(
        (950, 68),
        "VERSION 01.0",
        font=SMALL_FONT,
        fill=(115, 133, 190)
    )

    draw.text(
        (950, 305),
        "BUILD.EXPLORE.CREATE",
        font=SMALL_FONT,
        fill=RED
    )

    # Moving scanning indicator
    scan_x = 350 + int(
        500 * (0.5 + 0.5 * math.sin(frame / FRAME_COUNT * math.tau))
    )

    draw.line(
        (scan_x, 90, scan_x, 270),
        fill=(82, 107, 255, 70),
        width=2
    )


def draw_logo(image, frame):
    glow = Image.new("RGBA", (WIDTH, HEIGHT), (0, 0, 0, 0))
    glow_draw = ImageDraw.Draw(glow)

    pulse = (math.sin(frame / FRAME_COUNT * math.tau) + 1) / 2
    alpha = int(90 + pulse * 65)

    glow_draw.text(
        (600, 165),
        "6SSB",
        font=LOGO_FONT,
        anchor="mm",
        fill=(*BLUE, alpha),
        stroke_width=5,
        stroke_fill=(*VIOLET, alpha // 2)
    )

    glow = glow.filter(ImageFilter.GaussianBlur(16))
    image.alpha_composite(glow)

    draw = ImageDraw.Draw(image)

    draw.text(
        (600, 165),
        "6SSB",
        font=LOGO_FONT,
        anchor="mm",
        fill=WHITE,
        stroke_width=1,
        stroke_fill=BLUE
    )

    # Energy underline
    for x in range(430, 770):
        amount = (x - 430) / 340
        color = mix_color(
            BLUE,
            RED,
            amount
        )

        draw.line(
            (x, 220, x, 223),
            fill=color
        )

    draw.text(
        (600, 257),
        "BUILD. EXPLORE. EXPERIMENT.",
        font=TAGLINE_FONT,
        anchor="mm",
        fill=(196, 204, 234)
    )


def create_frame(frame_number):
    image = Image.new(
        "RGBA",
        (WIDTH, HEIGHT),
        (*BG, 255)
    )

    draw_background(image)
    draw_atmosphere(image, frame_number)
    draw_particles(image, frame_number)
    draw_orbits(image, frame_number)
    draw_interface(image, frame_number)
    draw_logo(image, frame_number)

    return image.convert("RGB")


def main():
    OUTPUT.parent.mkdir(parents=True, exist_ok=True)

    print("Generating 6SSB hero animation...")

    frames = [
        create_frame(i)
        for i in range(FRAME_COUNT)
    ]

    # Convert to a shared palette for smaller GIF size.
    palette_frames = []
    palette = frames[0].convert("P", palette=Image.Palette.ADAPTIVE)

    for frame in frames:
        palette_frames.append(
            frame.quantize(palette=palette)
        )

    palette_frames[0].save(
        OUTPUT,
        save_all=True,
        append_images=palette_frames[1:],
        duration=FRAME_DURATION,
        loop=0,
        optimize=True,
        disposal=2
    )

    print(f"Hero animation created: {OUTPUT}")
    print(f"Resolution: {WIDTH}x{HEIGHT}")
    print(f"Frames: {FRAME_COUNT}")
    print(f"Duration: {FRAME_COUNT * FRAME_DURATION / 1000:.2f}s")


if __name__ == "__main__":
    main()
