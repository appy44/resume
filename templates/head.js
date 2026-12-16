module.exports = (_, { site, esc }) => `    <title>${esc(site.pageTitle)}</title>
    <meta name="description" content="${esc(site.googleDescription)}">
    <link rel="canonical" href="${esc(site.url)}">
    <meta property="og:title" content="${esc(site.shareTitle)}">
    <meta property="og:description" content="${esc(site.shareDescription)}">
    <meta property="og:type" content="profile">
    <meta property="og:url" content="${esc(site.url)}">`;
