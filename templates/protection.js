// Copy protection. Messages and the on/off switch: content/protection.json. How it works: js/protection.js
module.exports = (d, { esc }) => !d.enabled ? "" : `<!-- Copy protection -->
${d.copyAllowedIn ? `<style>${d.copyAllowedIn} { -webkit-user-select: text; user-select: text; }</style>
` : ""}<div id="guard-toast" class="guard-toast" role="status"></div>
<p id="guard-print">${esc(d.printedPage)}</p>
<script type="application/json" id="guard-text">${JSON.stringify({ copyAllowedIn: d.copyAllowedIn, messages: d.messages, clipboardText: d.clipboardText }).replace(/</g, "\\u003c")}</script>
<script src="js/protection.js"></script>`;
