// Skills: click one to copy it. After two, the "Copy all" button appears and lights up. Messages: content/skills.json
(function () {
    const section = document.getElementById("skills"), all = document.getElementById("skills-copy");
    const toast = document.createElement("div");
    toast.className = "guard-toast copy-toast";
    toast.setAttribute("role", "status");
    document.body.append(toast);

    let timer;
    function say(message) {
        toast.textContent = message;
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

    // "Copy all" stays hidden until someone has copied two different skills, or selected some and copied them
    const used = new Set();
    let headSeen = true, sectionSeen = true;
    const place = () => all.classList.toggle("floating", all.classList.contains("highlight") && !headSeen && sectionSeen);   // heading off screen: show it near the bottom until it is used
    new IntersectionObserver(([e]) => { headSeen = e.isIntersecting; place(); }).observe(all.parentElement);
    new IntersectionObserver(([e]) => { sectionSeen = e.isIntersecting; place(); }).observe(section);
    function reveal() { all.classList.add("ready", "highlight"); place(); }

    const one = (chip) => {
        copy(chip.textContent, all.dataset.copied.replace("{skill}", chip.textContent), chip);
        used.add(chip);
        if (used.size === 2) reveal();
    };
    for (const chip of section.querySelectorAll(".skill-chip")) {
        chip.addEventListener("click", () => { if (getSelection().isCollapsed) one(chip); });   // not while someone is selecting text
        chip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); one(chip); } });
    }
    all.addEventListener("click", () => {
        all.classList.remove("highlight");
        setTimeout(place, 900);   // a floating button leaves after it turned green
        const list = [...section.querySelectorAll(".skills")].map((group) => `${group.previousElementSibling.textContent}: ${[...group.querySelectorAll(".skill-chip")].map((chip) => chip.textContent).join(", ")}`);
        copy(list.join("\n"), all.dataset.copiedAll, all);
    });
    // copying a selection with Ctrl + C or the right-click menu
    section.addEventListener("copy", () => { if (getSelection().isCollapsed) return; say(all.dataset.copiedText); if (!all.classList.contains("ready")) reveal(); });
})();
