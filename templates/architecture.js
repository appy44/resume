// "wide": true in content/architecture.json puts an item on its own row, in the centre
module.exports = (d, { esc }) => `<section id="architecture">
    <h2>${esc(d.heading)}</h2>
    <div class="focus">
${d.items.map((x) => `        <div${x.wide ? ' class="wide"' : ""}><i class="fa fa-${esc(x.icon)}" aria-hidden="true"></i><h3>${esc(x.title)}</h3><p>${esc(x.text)}</p></div>`).join("\n")}
    </div>
</section>`;
