"""Keep pre-rename app update URLs and bookmarked pages working.

Usage: python3 Distribution/sync_legacy_site.py /path/to/latest/website/checkout
Run after changing /eroster content and before publishing. Never change manifest
build availability here: mirror the approved canonical files byte for byte.
"""
from pathlib import Path
from html import escape
import json
import shutil
import sys


def sync_legacy_site(site: Path):
    canonical = site / 'eroster'
    legacy = site / 'myroster'
    if not (canonical / 'index.html').is_file():
        raise ValueError('Expected the current website checkout with eroster/index.html')
    for source in canonical.rglob('*'):
        if not source.is_file():
            continue
        relative = source.relative_to(canonical)
        destination = legacy / relative
        destination.parent.mkdir(parents=True, exist_ok=True)
        if source.suffix == '.html':
            path = '/eroster/' + ('' if relative.as_posix() == 'index.html' else relative.as_posix())
            destination.write_text(f'''<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>eRoster HKG · Page moved</title><link rel="canonical" href="https://ammteclab.com{escape(path, quote=True)}">
<script>location.replace({json.dumps(path)} + location.search + location.hash);</script>
<meta http-equiv="refresh" content="0;url={escape(path, quote=True)}">
<meta name="robots" content="noindex"></head><body>
<p>eRoster HKG has moved. <a href="{escape(path, quote=True)}">Continue to eRoster</a>.</p>
</body></html>\n''')
        else:
            # JSON clients cannot follow HTML redirects. Old asset URLs also remain valid.
            shutil.copyfile(source, destination)


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit(__doc__)
    sync_legacy_site(Path(sys.argv[1]))
