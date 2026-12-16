// Skills: click one to copy it, or use the button to copy the whole list. Messages: content/skills.json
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

    const one = (chip) => copy(chip.textContent, all.dataset.copied.replace("{skill}", chip.textContent), chip);
    for (const chip of section.querySelectorAll(".skill-chip")) {
        chip.addEventListener("click", () => { if (getSelection().isCollapsed) one(chip); });   // not while someone is selecting text
        chip.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); one(chip); } });
    }
    all.addEventListener("click", () => {
        const list = [...section.querySelectorAll(".skills")].map((group) => `${group.previousElementSibling.textContent}: ${[...group.querySelectorAll(".skill-chip")].map((chip) => chip.textContent).join(", ")}`);
        copy(list.join("\n"), all.dataset.copiedAll, all);
    });
    // copying a selection with Ctrl + C or the right-click menu
    section.addEventListener("copy", () => { if (!getSelection().isCollapsed) say(all.dataset.copiedText); });
})();
