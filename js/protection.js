// Copy protection: text, images, right-click, save, print and developer tool shortcuts.
// Messages and the on/off switch are in content/protection.json.
// Email links are left alone on purpose, so a recruiter can always copy the address.
// In Skills, the message says to click a skill instead (js/copy-skills.js).
(function () {
    const text = JSON.parse(document.getElementById("guard-text").textContent);
    const toast = document.getElementById("guard-toast");
    const turn = {};
    let timer;

    function say(kind) {
        const list = text.messages[kind] || [];
        if (!list.length) return;
        turn[kind] = (turn[kind] ?? -1) + 1;
        toast.textContent = list[turn[kind] % list.length];
        toast.classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove("show"), 2200);
    }

    const element = (node) => node && (node.nodeType === 1 ? node : node.parentElement);
    const allowed = (node) => !!element(node)?.closest('a[href^="mailto:"], input, textarea');
    const emailSelected = () => {
        const s = window.getSelection();
        return !!s && !s.isCollapsed && allowed(s.anchorNode) && allowed(s.focusNode);
    };
    const stop = (e, kind) => {
        e.preventDefault();
        e.stopPropagation();
        const inSkills = (kind === "copy" || kind === "rightClick") && (element(e.target)?.closest("#skills") || document.querySelector("#skills:hover"));
        if (inSkills && window.hintSkills) window.hintSkills(); else say(kind);
    };
    const on = (name, fn) => window.addEventListener(name, fn, true);

    on("contextmenu", (e) => { if (!allowed(e.target)) stop(e, element(e.target)?.closest("img, .googly-wrapper") ? "image" : "rightClick"); });
    on("selectstart", (e) => { if (!allowed(e.target)) e.preventDefault(); });
    on("dragstart", (e) => stop(e, element(e.target)?.closest("img") ? "image" : "copy"));
    for (const name of ["copy", "cut"]) on(name, (e) => {
        if (allowed(e.target) || emailSelected()) return;
        e.clipboardData?.setData("text/plain", text.clipboardText);
        stop(e, "copy");
    });

    on("keydown", (e) => {
        const key = (e.code || "").startsWith("Key") ? e.code.slice(3).toLowerCase() : "";   // the same key with Caps Lock or Option held
        const letter = /^[a-z]$/i.test(e.key) ? e.key.toLowerCase() : key;
        if (e.key === "F12") return stop(e, "devtools");
        if (!e.ctrlKey && !e.metaKey) return;
        if ((e.shiftKey || e.altKey) && "ijckeu".includes(letter || "-")) return stop(e, "devtools");
        if (letter === "u") return stop(e, "devtools");
        if (letter === "s") return stop(e, "save");
        if (letter === "p") return stop(e, "print");
        if (e.shiftKey || e.altKey) return;
        if ("acx".includes(letter || "-") && !allowed(e.target) && !emailSelected()) stop(e, "copy");
    });
})();
