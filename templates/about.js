module.exports = (d, { esc }) => `<section id="about">
    <h2>${esc(d.heading)}</h2>
${d.paragraphs.map((p) => `    <p>${esc(p)}</p>`).join("\n")}
</section>`;
