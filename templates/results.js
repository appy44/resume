module.exports = (d, { esc }) => `<section id="results" aria-label="Results">
${d.items.map((x) => `    <div class="result"><strong>${esc(x.number)}</strong><span>${esc(x.text)}</span></div>`).join("\n")}
</section>`;
