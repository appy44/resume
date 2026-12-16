// Skills: click one to copy it. After two, the "Copy all" button appears and lights up.
// Trying to select, copy or right-click here shows a hint to click instead. Messages: content/skills.json
(function () {
    const section = document.getElementById("skills"), all = document.getElementById("skills-copy");
    const toast = document.createElement("div");
    toast.className = "guard-toast copy-toast";
    toast.setAttribute("role", "status");
    document.body.append(toast);

    let timer;
    function say(message, hint = false) {
        toast.textContent = message;
        toast.classList.toggle("hint", hint);
        toast.classList.add("show");
        clearTimeout(timer);
        timer = setTimeout(() => toast.classList.remove("show"), 1800);
    }
    async function copy(text, message, target) {
        try { await navigator.clipboard.writeText(text); }
        catch (e) {   // older browsers
            const area = document.createElement("textarea");
            area.value = text;
            area.style.cssText = "position:fixed;opacity:0";
            document.body.append(area);
            area.select();
            const done = document.execCommand("copy");
            area.remove();
            target.focus({ preventScroll: true });
            if (!done) return;
        }
        say(message);
        target.classList.add("copied");
        setTimeout(() => target.classList.remove("copied"), 900);
    }

    // "Copy all" stays hidden until someone has copied two different skills
    const used = new Set();
    // when the heading is off screen the button floats near the bottom, but only while the Skills card is behind it
    function place() {
        const card = section.getBoundingClientRect(), head = all.parentElement.getBoundingClientRect(), bottom = window.innerHeight;
        const headSeen = head.bottom > 0 && head.top < bottom;
        all.classList.toggle("floating", all.classList.contains("highlight") && !headSeen && card.top < bottom - 150 && card.bottom > bottom - 64);
    }
    for (const name of ["scroll", "resize"]) window.addEventListener(name, () => { if (all.classList.contains("highlight")) place(); }, { passive: true });
    function reveal() { all.classList.add("ready", "highlight"); place(); }

    const one = (chip) => {
        copy(chip.textContent, all.dataset.copied.replace("{skill}", chip.textContent), chip);
        used.add(chip);
        if (used.size === 2) reveal();
    };
    for (const chip of section.querySelectorAll(".skill-chip")) {
        chip.addEventListener("click", (e) => { one(chip); if (e.detail) chip.blur(); });   // no focus ring left after a mouse click
        chip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); one(chip); } });
    }
    all.addEventListener("click", () => {
        all.classList.remove("highlight");
        setTimeout(place, 900);   // a floating button leaves after it turned green
        const list = [...section.querySelectorAll(".skills")].map((group) => `${group.previousElementSibling.textContent}: ${[...group.querySelectorAll(".skill-chip")].map((chip) => chip.textContent).join(", ")}`);
        copy(list.join("\n"), all.dataset.copiedAll, all);
    });

    // someone tries to select the text: light up the skills and say what to do
    let glow, from = null;
    window.hintSkills = () => {   // also called by js/protection.js
        say(all.dataset.hint, true);
        section.classList.add("click-me");
        clearTimeout(glow);
        glow = setTimeout(() => section.classList.remove("click-me"), 1500);
    };
    section.addEventListener("pointerdown", (e) => { from = e.pointerType === "mouse" && e.button === 0 && !e.target.closest("button") ? e : null; });
    window.addEventListener("pointerup", () => { from = null; });
    section.addEventListener("pointermove", (e) => {
        if (!from || Math.hypot(e.clientX - from.clientX, e.clientY - from.clientY) < 14) return;
        from = null;
        window.hintSkills();
    });
})();
