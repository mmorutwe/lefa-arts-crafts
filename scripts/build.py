"""Build only public website assets, never repository or development files."""
from pathlib import Path
import shutil, re
root=Path(__file__).resolve().parents[1]
out=root/'dist'
if out.exists(): shutil.rmtree(out)
out.mkdir()
files=['index.html','styles.css','app.js','config.js','woven.js','enquiry.js','_headers','robots.txt']
for name in files: shutil.copy2(root/name,out/name)
refs=set()
for name in ('index.html','styles.css','app.js','woven.js'):
    refs.update(re.findall(r'assets/[A-Za-z0-9_.\-/]+\.(?:jpg|jpeg|png|webp|svg|woff2)', (root/name).read_text(), re.I))

# Include original product photos referenced by filename.
for filename in re.findall(
    r'original-IMG_[0-9]+\.jpg',
    (root/'app.js').read_text(),
    re.I
):
    refs.add('assets/' + filename)


# Required catalogue images generated at runtime.
refs.update({
    'assets/original-IMG_0700.jpg',
    'assets/original-IMG_0701.jpg',
    'assets/original-IMG_0703.jpg',
})


# Resolve dynamically generated original photo paths.
for photo_id in re.findall(
    r'IMG_[0-9]+',
    (root/'app.js').read_text()
):
    refs.add(f'assets/original-{photo_id}.jpg')

for name in sorted(refs):
    src=root/name
    if not src.is_file(): raise SystemExit(f'Missing asset: {name}')
    dst=out/name; dst.parent.mkdir(parents=True,exist_ok=True); shutil.copy2(src,dst)
print(f'Built dist/ with {len(refs)} referenced assets.')
