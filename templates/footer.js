module.exports = (d, { site, esc }) => `<footer>
    <p><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></p>
    <p>${esc(d.text)}</p>
</footer>`;
