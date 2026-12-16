// The first job in content/experience.json is shown first and starts open.
module.exports = (d, { esc }) => {
    const spans = (list, cls) => (list || []).map((x) => `<span${cls ? ` class="${cls}"` : ""}>${esc(x)}</span>`).join("");
    const year = (s) => (String(s).match(/\d{4}/) || ["now"])[0];
    const job = (j, i) => {
        const id = d.jobs.length - i, open = i === 0, current = year(j.to) === "now", when = current ? `Since ${esc(j.from)}` : `${esc(j.from)} to ${esc(j.to)}`;   // "to": "today" shows as "Since ..."
        const years = current ? `Since ${year(j.from)}` : `${year(j.from)} to ${year(j.to)}`;
        return `        <div class="job${open ? " open current" : ""}">
            <button type="button" class="job-tab" id="job-tab-${id}" aria-controls="job-${id}" aria-expanded="${open}">
                <i class="fa fa-building" aria-hidden="true"></i>
                <span class="tab-wide"><span class="chip">${esc(j.shortName)}</span><span class="years">${years}</span></span>
                <span class="tab-phone"><strong>${esc(j.role)}</strong><span>${esc(j.company)}</span><span class="years">${when}</span></span>
                <i class="fa fa-chevron-down" aria-hidden="true"></i>
            </button>
            <article class="job-panel" id="job-${id}" aria-labelledby="job-tab-${id}">
                <div class="job-facts">
                    <h3>${esc(j.role)}</h3>
                    <p class="job-co">${esc(j.company)}</p>
                    <p class="job-when">${when}</p>
                    <p class="pills">${spans(j.domains, "pill")}</p>
                </div>
                <div class="job-work">
                    <ul>
${j.points.map((x) => `                        <li>${esc(x)}</li>`).join("\n")}
                    </ul>
                    <p class="job-tags">${spans(j.highlights, "win")}${spans(j.tools)}</p>
                </div>
            </article>
        </div>`;
    };
    return `<section id="experience">
    <div class="exp-head"><h2>${esc(d.heading)}</h2><button type="button" class="cv-btn" id="jobs-all" aria-pressed="false">Show all</button></div>
${d.intro ? `    <p class="exp-intro">${esc(d.intro)}</p>
` : ""}    <div class="career" style="--jobs: ${d.jobs.length}">
${d.jobs.map(job).join("\n")}
    </div>
</section>`;
};
