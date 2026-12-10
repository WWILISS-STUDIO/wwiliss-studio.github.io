from pathlib import Path
from PIL import Image
import json

root = Path(__file__).resolve().parents[1]
rows = []
for src in sorted((root / "assets/images").rglob("*.png")):
    dest = src.with_suffix(".webp")
    with Image.open(src) as im:
        im = im.convert("RGBA" if "A" in im.getbands() or "transparency" in im.info else "RGB")
        limit = 1200 if "covers" in src.parts else 1600
        im.thumbnail((limit, limit), Image.Resampling.LANCZOS)
        im.save(dest, "WEBP", quality=88, method=6)
    if dest.stat().st_size >= src.stat().st_size:
        dest.unlink()
        continue
    rows.append({"original":src.relative_to(root).as_posix(),"optimized":dest.relative_to(root).as_posix(),"png_bytes":src.stat().st_size,"webp_bytes":dest.stat().st_size})
for name in ["index.html","css/style.css","js/main.js"]:
    p=root/name
    s=p.read_text(encoding="utf-8")
    for row in rows:
        old=row["original"]
        new=row["optimized"]
        # Keep PNG for social previews, structured data and favicon.
        s="\n".join(line if any(k in line for k in ["og:image","twitter:image","application/ld+json","https://","rel=\"icon\""]) and name=="index.html" else line.replace(old,new) for line in s.split("\n"))
    p.write_text(s,encoding="utf-8")
report={"files":rows,"png_bytes":sum(x["png_bytes"] for x in rows),"webp_bytes":sum(x["webp_bytes"] for x in rows)}
(root/"image-optimization-report.json").write_text(json.dumps(report,indent=2)+"\n",encoding="utf-8")
print(json.dumps(report,indent=2))
