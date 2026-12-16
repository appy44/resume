module.exports = (d, { esc }) => `<section id="education">
    <h2>${esc(d.heading)}</h2>
    <div class="degrees">
${d.degrees.map((x) => `        <div class="degree"><i class="fa fa-${esc(x.icon)}" aria-hidden="true"></i><div><h3>${esc(x.name)}</h3><p>${esc(x.level)}</p></div></div>`).join("\n")}
    </div>
</section>`;
