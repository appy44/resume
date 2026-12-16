# mayursontale.in

Change the text in `content/`. Never edit `index.html`: it is created by the build.

| To change | Edit |
|---|---|
| Name, years, email, LinkedIn, section order, Google text | `content/site.json` |
| Top of the page | `content/hero.json` |
| Hire Me popup | `content/hire-me.json` |
| What I design | `content/architecture.json` |
| The three numbers | `content/results.json` |
| About Me | `content/about.json` |
| Jobs | `content/experience.json` |
| Skills | `content/skills.json` |
| Education | `content/education.json` |
| Footer | `content/footer.json` |
| Copy protection: messages, on/off | `content/protection.json` |
| Project showcase | `showcase/projects.config.js` |
| CV | replace `cv/Mayur_Sontale_CV.pdf`, keep the name |

`{{years}}`, `{{name}}` and `{{email}}` in any text are filled in from `content/site.json`.

## Preview on your computer
Run `node build.js`, or `node build.js --watch` to rebuild on every save, then open `index.html`.
If a file has a mistake, the build names the file and leaves the old page as it was.

## Common changes
- **New job:** copy a job in `content/experience.json` to the top of the list. Set `"to": "today"` only for the current one.
- **Hide or move a section:** edit the `sections` list in `content/site.json`.
- **Add a new section:** create `content/talks.json` with `heading`, `paragraphs` and `points`, then add `"talks"` to that list.

## Layout
`templates/` holds one layout file per section, `css/portfolio.css` the styles.
