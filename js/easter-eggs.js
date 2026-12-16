// Easter eggs. Messages, hints and the on/off switch are in content/easter-eggs.json.
//   Hover the name or title ......... previews architect mode (beta), leaving ends it
//   Click the title or name ......... keeps beta on; the light/dark switch, Esc or another click ends it
//   Click the portrait .............. eyes roll
//   Click the footer, type "goal" ... football
//   Type "sudo hire" ................ opens the Hire Me popup
// Small hints pop up next to these, one at a time, once per visit, and not for things already found.
(function () {
    const { messages, hints } = JSON.parse(document.getElementById("egg-text").textContent);
    const $$ = (selector) => document.querySelector(selector);
    const root = document.documentElement;
    const toast = $$("#egg-toast"), bubble = $$("#egg-hint"), themeSwitch = $$("#mode-toggle");
    const title = $$(".hero-text .subtitle"), heading = $$(".hero-text h1"), name = $$(".hero-text .highlight");
    const face = $$(".googly-wrapper"), footer = $$("footer");
    const touch = window.matchMedia("(hover: none)").matches;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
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
            inTimer = setTimeout(() => { betaOn(); find("name"); showHint(hints.keepBeta, title, "right"); }, 140);   // ignores a mouse just passing by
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
        hideHint(); find("footer");
        say(messages.goal);
        if (calm.matches || $$(".egg-ball")) return;
        const ball = document.createElement("div");
        ball.className = "egg-ball";
        ball.textContent = "⚽";
        ball.setAttribute("aria-hidden", "true");
        document.body.append(ball);
        const end = window.innerWidth + 80;
        const high = Math.min(window.innerHeight * 0.45, 320);
        const at = (x, y, offset, easing) => ({ transform: `translate(${end * x}px, ${-high * y}px) rotate(${1080 * x}deg)`, offset, easing });
        ball.animate([
            at(0, 0, 0, "ease-out"), at(.22, 1, .22, "ease-in"), at(.44, 0, .44, "ease-out"),
            at(.58, .5, .58, "ease-in"), at(.72, 0, .72, "ease-out"), at(.81, .2, .81, "ease-in"),
            at(.9, 0, .9, "linear"), at(1, 0, 1)
        ], { duration: 2600 }).onfinish = () => ball.remove();
    }
    footer.addEventListener("click", (e) => { if (!e.target.closest("a, button")) goal(); });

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

    /* ---- hints while browsing: one at a time, with a pause between them ---- */
    const shown = load(visit, "egg-hints") || [];
    const tips = [
        { egg: "name", target: name, side: "below", text: touch ? hints.nameOnPhone : hints.name },
        { egg: "portrait", target: face, side: "below", text: hints.portrait },
        { egg: "skills", target: $$("#skills h2"), side: "right", text: touch ? "" : hints.skills },   // typing needs a keyboard
        { egg: "footer", target: footer, side: "above", text: hints.footer }
    ].filter((tip) => tip.target && tip.text && !shown.includes(tip.egg) && !found.includes(tip.egg));
    const inView = (el) => { const r = el.getBoundingClientRect(); const middle = r.top + r.height / 2; return r.top > 60 && middle < window.innerHeight - 30; };
    if (hints.show && tips.length) {
        lastHint = Date.now() - 2500;
        const timer = setInterval(() => {
            if (hintTarget || isOn() || document.hidden || Date.now() - lastHint < 5000 || HM.modal.style.display === "flex") return;
            const i = tips.findIndex((tip) => !found.includes(tip.egg) && inView(tip.target));
            if (i < 0) return;
            const [tip] = tips.splice(i, 1);
            shown.push(tip.egg);
            save(visit, "egg-hints", shown);
            showHint(tip.text, tip.target, tip.side, 4500);
            if (!tips.length) clearInterval(timer);
        }, 500);
    }

    console.log("%c" + messages.console, "font-size:16px;color:#c92a5b;font-weight:bold");
})();
