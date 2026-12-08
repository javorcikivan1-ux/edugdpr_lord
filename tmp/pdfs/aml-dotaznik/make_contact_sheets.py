from pathlib import Path
from PIL import Image, ImageDraw

folder = Path(__file__).parent
pages = sorted(folder.glob("page-*.png"))
for group_index, start in enumerate(range(0, len(pages), 9), 1):
    group = pages[start:start + 9]
    thumbs = []
    for index, path in enumerate(group, start + 1):
        image = Image.open(path).convert("RGB")
        image.thumbnail((330, 465))
        canvas = Image.new("RGB", (350, 500), "white")
        canvas.paste(image, ((350 - image.width) // 2, 25))
        ImageDraw.Draw(canvas).text((12, 6), f"Page {index}", fill="black")
        thumbs.append(canvas)
    sheet = Image.new("RGB", (1050, 1500), "#dddddd")
    for offset, thumb in enumerate(thumbs):
        sheet.paste(thumb, ((offset % 3) * 350, (offset // 3) * 500))
    sheet.save(folder / f"contact-sheet-{group_index}.png")
