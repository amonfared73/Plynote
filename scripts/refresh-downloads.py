"""Run after staging a new versioned APK to rotate downloads and README links."""
from pathlib import Path
import re
import subprocess

paths = subprocess.check_output(['git', 'ls-files', 'downloads'], text=True).splitlines()
apks = [p for p in paths if re.fullmatch(r'downloads/Plynote-\d+(?:\.\d+)+\.apk', p)]
apks.sort(key=lambda p: tuple(map(int, Path(p).stem.split('-')[1].split('.'))), reverse=True)
if len(apks) < 3 or not all(Path(p).is_file() for p in apks[:3]):
    raise SystemExit('Expected three staged APKs in downloads/')
readme = Path('README.md')
text = readme.read_text()
base = 'https://raw.githubusercontent.com/amonfared73/Plynote/main/'
if base + apks[0] not in text.splitlines()[2]:
    raise SystemExit('Update the latest APK link at the top of README.md first.')
links = [f"[v{Path(p).stem.split('-')[1]}]({base}{p})" for p in apks[1:3]]
line = 'Previous Android downloads · ' + ' · '.join(links)
if 'Previous Android downloads · ' in text:
    text = re.sub(r'^Previous Android downloads · .*$', line, text, flags=re.M)
else:
    header, latest, body = text.split('\n\n', 2)
    text = '\n\n'.join([header, latest, line, body])
if apks[3:]:
    subprocess.run(['git', 'rm', '--', *apks[3:]], check=True)
readme.write_text(text)
