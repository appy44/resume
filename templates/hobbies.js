// effect is one of: football, games, ride. The drawings are in css/hobbies.css, the football kick in js/hobbies.js
const scenes = {
    football: `<span class="net"></span><i class="fa fa-futbol-o ball"></i>`,
    games: `<span class="sun"></span><span class="stars">★★★★★</span><span class="palm">🌴</span><span class="palm right">🌴</span><span class="street"></span>`,
    ride: `<span class="places">🏔️<b></b>🌲<b></b>🏖️<b></b>🌉<b></b>🏕️<b></b>🏔️<b></b>🌲<b></b>🏖️<b></b>🌉<b></b>🏕️<b></b></span><span class="road"></span><i class="fa fa-motorcycle bike"></i>`
};
module.exports = (d, { esc }) => `<section id="hobbies">
    <h2>${esc(d.heading)}</h2>
    <div class="hobbies">
${d.hobbies.map((x) => `        <button type="button" class="hobby hobby-${esc(x.effect)}" data-effect="${esc(x.effect)}">
            <span class="scene" aria-hidden="true">${scenes[x.effect] || ""}</span>
            <i class="fa fa-${esc(x.icon)} hobby-icon" aria-hidden="true"></i>
            <span class="hobby-name">${esc(x.name)}</span>
            <span class="hobby-note">${esc(x.onHover)}</span>
        </button>`).join("\n")}
    </div>
</section>`;
