// Easter eggs. Messages, hints and the on/off switch are in content/easter-eggs.json.
//   Hover the name .................. previews architect mode (beta), leaving ends it
//   Hover the title ................. only the words change to the teaser (css/portfolio.css)
//   Click the title or name ......... keeps beta on; the light/dark switch, Esc or another click ends it
//   Click the portrait .............. eyes roll
//   Type "goal" ..................... football
//   Type "sudo hire" ................ opens the Hire Me popup
// More eggs live in their own folders in eggs/. They use window.Eggs.hint() and window.Eggs.found() from this file.
// Small hints pop up next to these, one at a time, once per visit, and not for things already found.
(function () {
    const { messages, hints } = JSON.parse(document.getElementById("egg-text").textContent);
    const $$ = (selector) => document.querySelector(selector);
    const root = document.documentElement;
    const toast = $$("#egg-toast"), bubble = $$("#egg-hint"), themeSwitch = $$("#mode-toggle");
    const title = $$(".hero-text .subtitle"), heading = $$(".hero-text h1"), name = $$(".hero-text .highlight");
    const face = $$(".googly-wrapper");
    const touch = window.matchMedia("(hover: none)").matches;
    const load = (store, key) => { try { return JSON.parse(store().getItem(key)); } catch (e) { return null; } };
    const save = (store, key, value) => { try { store().setItem(key, JSON.stringify(value)); } catch (e) {} };
    const visit = () => sessionStorage, always = () => localStorage;

    const found = load(always, "eggs-found") || [];
    function find(egg) { if (!found.includes(egg)) { found.push(egg); save(always, "eggs-found", found); } }

    let toastTimer;
    function say(message) {
        toast.textContent = message;
        toast.classList.add("show");
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
    }

    /* ---- hint bubble next to an element ---- */
    let hintTimer, hintTarget = null, lastHint = 0;
    function showHint(message, target, side, time) {
        if (!hints.show || !message) return;
        hideHint();
        bubble.textContent = message;
        const t = target.getBoundingClientRect(), w = bubble.offsetWidth, h = bubble.offsetHeight;
        if (side === "right" && t.right + w + 24 > root.clientWidth) side = "above";
        const x = side === "right" ? t.right + 14 : Math.max(10, Math.min(t.left + t.width / 2 - w / 2, root.clientWidth - w - 10));
        const y = side === "right" ? t.top + t.height / 2 - h / 2 : side === "above" ? t.top - h - 12 : t.bottom + 12;
        bubble.style.left = `${x + window.scrollX}px`;
        bubble.style.top = `${y + window.scrollY}px`;
        bubble.style.setProperty("--tip", `${Math.max(16, Math.min(t.left + t.width / 2 - x, w - 16))}px`);
        bubble.dataset.side = side;
        bubble.classList.add("show");
        hintTarget = target;
        target.classList.add("egg-glow");
        if (time) hintTimer = setTimeout(hideHint, time);
    }
    function hideHint() {
        clearTimeout(hintTimer);
        if (!hintTarget) return;
        bubble.classList.remove("show");
        hintTarget.classList.remove("egg-glow");
        hintTarget = null;
        lastHint = Date.now();
    }

    /* ---- architect mode (beta) ---- */
    let kept = false, inTimer, outTimer;
    const isOn = () => root.hasAttribute("data-egg");
    function betaOn() {
        root.setAttribute("data-theme", "night");
        root.setAttribute("data-egg", "blueprint");
    }
    function betaOff() {
        kept = false;
        save(visit, "egg-beta", false);
        hideHint();
        if (!isOn()) return;
        root.removeAttribute("data-egg");
        root.setAttribute("data-theme", themeSwitch.checked ? "night" : "");   // back to the visitor's own theme
    }
    function keepBeta() {
        clearTimeout(inTimer); clearTimeout(outTimer);
        hideHint();
        kept = true;
        save(visit, "egg-beta", true);
        find("name");
        betaOn();
        say(messages.betaOn);
    }
    for (const part of [title, name]) {
        part.addEventListener("pointerenter", (e) => {
            if (e.pointerType !== "mouse" || kept || isOn()) return;
            inTimer = setTimeout(() => {   // ignores a mouse just passing by
                if (part === title) return showHint(hints.tryBeta, title, "right");   // the title only changes its words
                betaOn(); find("name"); showHint(hints.keepBeta, title, "right");
            }, 140);
        });
        part.addEventListener("pointerleave", () => clearTimeout(inTimer));
        part.addEventListener("click", () => kept ? betaOff() : keepBeta());
    }
    // title and heading count as one area, so the mouse can travel from the name up to the title
    for (const part of [title, heading]) {
        part.addEventListener("pointerenter", () => clearTimeout(outTimer));
        part.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse" && !kept) { clearTimeout(outTimer); outTimer = setTimeout(() => { if (!kept) betaOff(); }, 260); } });
    }
    themeSwitch.addEventListener("click", (e) => { if (kept) { e.preventDefault(); setTimeout(betaOff); } });   // in beta, the switch only goes back to normal (after the browser has put it back)
    if (load(visit, "egg-beta")) { kept = true; betaOn(); }

    /* ---- portrait ---- */
    face.addEventListener("click", () => {
        hideHint(); find("portrait");
        if (face.classList.contains("dizzy")) return;
        face.classList.add("dizzy");
        setTimeout(() => face.classList.remove("dizzy"), 2000);
        say(messages.dizzy);
    });

    /* ---- football ---- */
    function goal() {
        say(messages.goal);
        window.kickBall?.();   // from js/hobbies.js
    }

    /* ---- typed words ---- */
    let typed = "";
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") return betaOff();
        if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.key.length !== 1 || HM.modal.style.display === "flex") return;
        typed = (typed + e.key.toLowerCase()).slice(-12);
        if (typed.endsWith("goal")) { typed = ""; goal(); }
        else if (typed.endsWith("sudo hire")) {
            typed = "";
            hideHint(); find("skills");
            say(messages.sudoHire);
            setTimeout(() => HM.open(), 900);
        }
    });

    $$("#hobbies")?.addEventListener("pointerover", (e) => { if (e.target.closest(".hobby")) { find("hobbies"); if (hintTarget === $$("#hobbies h2")) hideHint(); } });

    /* ---- hints while browsing: one at a time, with a pause between them ---- */
    const shown = load(visit, "egg-hints") || [];
    const tips = [];
    const addTip = (tip) => { if (hints.show && tip.target && tip.text && !shown.includes(tip.egg) && !found.includes(tip.egg)) tips.push(tip); };
    [
        { egg: "name", target: name, side: "below", text: touch ? hints.nameOnPhone : hints.name },
        { egg: "portrait", target: face, side: "below", text: hints.portrait },
        { egg: "skills", target: $$("#skills h2"), side: "right", text: touch ? "" : hints.skills },   // typing needs a keyboard
        { egg: "hobbies", target: $$("#hobbies h2"), side: "right", text: hints.hobbies }
    ].forEach(addTip);
    window.Eggs = {
        hint: addTip,
        found(egg) { find(egg); if (hintEgg === egg) hideHint(); }
    };
    const inView = (el) => { const r = el.getBoundingClientRect(); const middle = r.top + r.height / 2; return r.top > 60 && middle < window.innerHeight - 30; };
    let hintEgg = "";
    if (hints.show) {
        lastHint = Date.now() - 2500;
        setInterval(() => {
            if (!tips.length || hintTarget || isOn() || document.hidden || Date.now() - lastHint < 5000 || HM.modal.style.display === "flex") return;
            const i = tips.findIndex((tip) => !found.includes(tip.egg) && inView(tip.target));
            if (i < 0) return;
            const [tip] = tips.splice(i, 1);
            shown.push(tip.egg);
            save(visit, "egg-hints", shown);
            showHint(tip.text, tip.target, tip.side, 4500);
            hintEgg = tip.egg;
        }, 500);
    }

    console.log("%c" + messages.console, "font-size:16px;color:#c92a5b;font-weight:bold");
})();
