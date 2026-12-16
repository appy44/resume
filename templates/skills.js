module.exports = (d, { esc }) => `<section id="skills">
    <h2>${esc(d.heading)}</h2>
${d.groups.map((g) => `    <h3 class="skill-group">${esc(g.name)}</h3>
    <div class="skills">
${g.skills.map((s) => `        <span class="skill-chip" data-tone="click">${esc(s)}</span>`).join("\n")}
    </div>`).join("\n")}
</section>`;
