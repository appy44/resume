// Hidden extras. Messages, hints and the on/off switch: content/easter-eggs.json. How they work: js/easter-eggs.js
module.exports = ({ enabled, messages, hints }) => !enabled ? "" : `<!-- Easter eggs -->
<div id="egg-hint" class="egg-hint" aria-hidden="true"></div>
<div id="egg-toast" class="guard-toast" role="status"></div>
<script type="application/json" id="egg-text">${JSON.stringify({ messages, hints }).replace(/</g, "\\u003c")}</script>
<script src="js/easter-eggs.js"></script>`;
