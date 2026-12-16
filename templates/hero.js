module.exports = (d, { site, esc }) => {
    const bars = (s) => esc(s).replace(/\|/g, '<span class="test-line">|</span>');   // pink dividers
    // With a "titleTeaser": colour ripples through the title, and hovering glides it to the teaser (touch screens switch by themselves).
    // Each letter gets its position (--i) so the CSS can move them one after another.
    const letters = (text) => {
        let i = 0;
        return text.split(" ").map((word) => `<span class="word">${[...word].map((c) => `<span class="ch" style="--i:${i++}">${esc(c)}</span>`).join("")}</span>`).join(" ");
    };
    const title = d.titleTeaser
        ? `<p class="subtitle role-tease"><span class="role-read">${esc(d.title)} | ${esc(d.titleTeaser)}</span><span class="role role-now" aria-hidden="true">${letters(d.title)}</span><span class="role-bar" aria-hidden="true"> | </span><span class="role role-next" aria-hidden="true">${letters(d.titleTeaser)}</span></p>`
        : `<p class="subtitle">${bars(d.title)}</p>`;
    return `<section class="hero-card">
    <div class="hero-content">
        <div class="hero-text">
            ${title}
            <h1>${esc(d.greeting)} <span class="highlight">${esc(site.name)}</span></h1>
            <div class="tagline">
${d.lines.map((x, i) => `                <p${i + 1 === d.shineLine ? ' class="shine"' : ""}>${bars(x)}</p>`).join("\n")}
            </div>
            <div class="hero-actions">
                <button class="hire-btn hm-trigger" type="button" onclick="HM.open()">${esc(d.hireButton)}</button>
${d.cvButton ? `                <a class="cv-btn" href="${esc(site.cv)}" download>${esc(d.cvButton)}</a>\n` : ""}            </div>
            <div class="social-icons">
                <div class="icon-wrapper">
                    <a href="${esc(site.linkedin)}" class="neon-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile"><i class="fa fa-linkedin" aria-hidden="true"></i></a>
                    <a href="mailto:${esc(site.email)}" class="neon-icon" aria-label="Send me an email"><i class="fa fa-envelope" aria-hidden="true"></i></a>
                </div>
            </div>
        </div>
        <!-- Profile image with googly eyes -->
        <div class="hero-image googly-wrapper">
            <img src="${esc(d.image)}" width="250" height="250" alt="${esc(d.imageDescription)}" id="mayur-img">
            <div class="eye eye-left"><div class="pupil"></div></div>
            <div class="eye eye-right"><div class="pupil"></div></div>
        </div>
    </div>
</section>`;
};
