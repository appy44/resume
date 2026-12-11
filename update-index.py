"""Add/remove only the showcase mount. Does not rewrite original HTML bytes."""
import argparse
import re
from pathlib import Path

BEGIN = b'<!-- PORTFOLIO-SHOWCASE:BEGIN -->'
END = b'<!-- PORTFOLIO-SHOWCASE:END -->'
BLOCK = (Path(__file__).resolve().parent / 'showcase-mount.html').read_bytes().strip()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('index', nargs='?', default='index.html')
    parser.add_argument('--remove', action='store_true')
    parser.add_argument('--before-body-end', action='store_true', help='Use this only if the original has no footer element.')
    args = parser.parse_args()
    path = Path(args.index)
    original = path.read_bytes()
    newline = b'\r\n' if b'\r\n' in original else b'\n'
    block = BLOCK.replace(b'\r\n', b'\n').replace(b'\n', newline)
    if original.count(BEGIN) != original.count(END) or original.count(BEGIN) > 1:
        parser.error('Unexpected showcase markers; no changes made.')
    if args.remove:
        if BEGIN not in original:
            print('No showcase mount found; unchanged.'); return
        start = original.index(BEGIN)
        end = original.index(END, start) + len(END)
        if original[end:end+len(newline)] == newline: end += len(newline)
        updated = original[:start] + original[end:]
    else:
        if BEGIN in original:
            print('Showcase already installed; unchanged.'); return
        if b'id="portfolio-showcase"' in original or b"id='portfolio-showcase'" in original:
            parser.error('Existing showcase mount detected; no changes made.')
        required = ('showcase.js', 'showcase.css', 'projects.config.js')
        if any(not (path.parent / 'showcase' / f).is_file() for f in required):
            parser.error('Copy the showcase folder beside index.html first.')
        pattern = rb'</body\s*>' if args.before_body_end else rb'<footer(?=[\s>])'
        # Exclude comments and inline raw-text elements from match candidates.
        ignored = [(m.start(), m.end()) for m in re.finditer(rb'<!--.*?-->|<(script|style|textarea|title)\b[^>]*>.*?</\1\s*>', original, re.I | re.S)]
        matches = [m for m in re.finditer(pattern, original, re.I) if not any(a <= m.start() < b for a,b in ignored)]
        if len(matches) != 1:
            parser.error('Could not identify one insertion point. Paste showcase-mount.html manually after Skills, or use --before-body-end if appropriate.')
        pos = matches[0].start()
        updated = original[:pos] + block + newline + original[pos:]
    backup = path.with_name(path.name + '.showcase-backup')
    if not backup.exists(): backup.write_bytes(original)
    path.write_bytes(updated)
    print(f'Updated {path}. Original backup: {backup}')

if __name__ == '__main__': main()
