module.exports = (d) => `<!-- Hire Me modal -->
<div id="hm-modal" class="hm-modal" role="dialog" aria-modal="true" aria-label="Why hire Mayur">
    <div class="hm-modal-content">
        <button type="button" class="hm-close" onclick="HM.close()" aria-label="Close">&times;</button>
        <pre id="hm-output" class="hm-typewriter"></pre>
    </div>
</div>
<script type="application/json" id="hm-lines">${JSON.stringify(d.lines).replace(/</g, "\\u003c")}</script>`;
