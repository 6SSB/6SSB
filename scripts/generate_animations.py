from gif_builder import build_all_gifs
from svg_builder import build_all_svgs


def main():
    print("Generating 6SSB SVG assets and animated GIFs...")
    build_all_svgs()
    build_all_gifs()
    print("All animations and visual assets generated successfully.")


if __name__ == "__main__":
    main()
