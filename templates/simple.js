// Used for any new section that has no template of its own.
// content/<name>.json can hold: heading, paragraphs [ ], points [ ]
module.exports = (d, { esc, name }) => `<section id="${esc(name)}">
    <h2>${esc(d.heading)}</h2>
${(d.paragraphs || []).map((p) => `    <p>${esc(p)}</p>`).join("\n")}${d.points ? `
    <ul class="simple-list">
${d.points.map((p) => `        <li>${esc(p)}</li>`).join("\n")}
    </ul>` : ""}
</section>`;
