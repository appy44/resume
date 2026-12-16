// Hidden extras. Messages, hints and the main on/off switch: content/easter-eggs.json. How they work: js/easter-eggs.js
// Every folder in eggs/ is one more egg: settings.json (text, on/off), egg.js and, if it needs one, egg.css.
// To add one, add a folder. To remove one, delete its folder or set "enabled": false in its settings.json.
module.exports = ({ enabled, messages, hints }, { esc, eggs }) => !enabled ? "" : `<!-- Easter eggs -->
<div id="egg-hint" class="egg-hint" aria-hidden="true"></div>
<div id="egg-toast" class="guard-toast" role="status"></div>
<script type="application/json" id="egg-text">${JSON.stringify({ messages, hints }).replace(/</g, "\\u003c")}</script>
<script src="js/easter-eggs.js"></script>
${eggs.map((egg) => `${egg.css ? `<link rel="stylesheet" href="eggs/${egg.name}/egg.css">\n` : ""}<script src="eggs/${egg.name}/egg.js" data-settings="${esc(JSON.stringify(egg.settings))}"></script>`).join("\n")}`;
