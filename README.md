# Portfolio showcase module

The original portfolio source was not available; this package is an additive integration, not a reconstructed index.html. `preview.html` is a standalone demo. No live files were changed.

## Install
1. Copy the `showcase` folder and `update-index.py` and `showcase-mount.html` beside your existing `index.html`.
2. From that directory, run `python update-index.py` (Windows: `py update-index.py` also works). This inserts the mount before the actual footer tag and keeps all original bytes otherwise. If your site has no footer element, paste the contents of `showcase-mount.html` immediately after the Skills section manually, or use `python update-index.py --before-body-end` if end-of-body placement is suitable.
3. Open your existing website locally and review both themes and mobile layout. The module inherits typography and foreground color, but exact visual matching requires the actual original CSS.
4. Publish `index.html` and the `showcase` directory only. Keep the backup, preview and Python script local.

## Settings
Edit `showcase/projects.config.js`. `enabled: false` hides the entire section with no space and no stylesheet loaded. `visible: false` hides an individual project. `showComingSoon: false` disables the placeholder. If no visible projects and no placeholder remain, the section is hidden. Add project objects to the `projects` array, with unique `id` values for your own reference. Supported statuses: `live`, `beta`, `in-development`, `coming-soon`, `archived`. Links accept HTTP(S) only; use a full URL or site-root-relative path. Project text is inserted as text, not HTML. No backend, frameworks or network calls beyond loading local assets are needed.

## Remove
Disable via the global flag or run `python update-index.py --remove`, then delete the `showcase` directory if desired. Remove manual mount code if installed without the script. The installer leaves `index.html.showcase-backup` on disk; retain it locally and do not publish it.

## Preview
Open `preview.html` directly or run `python -m http.server 8000` here and open http://localhost:8000/preview.html. A local HTTP server is preferable if your browser restricts local scripts. The original website has not been browser-tested against this module.
