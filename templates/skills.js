module.exports = (d, { esc }) => `<section id="skills">
    <div class="skills-head"><h2>${esc(d.heading)}</h2><button type="button" class="cv-btn" id="skills-copy" data-copied="${esc(d.copied)}" data-copied-all="${esc(d.copiedAll)}" data-copied-text="${esc(d.copiedText)}">${esc(d.copyAll)}</button></div>
${d.groups.map((g) => `    <h3 class="skill-group">${esc(g.name)}</h3>
    <div class="skills">
${g.skills.map((s) => `        <span class="skill-chip" data-tone="click" role="button" tabindex="0" title="Click to copy">${esc(s)}</span>`).join("\n")}
    </div>`).join("\n")}
</section>`;
