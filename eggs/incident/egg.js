// Hover or tap the "Early failure detection" item: a service breaks, gets caught and is fixed.
// Text and on/off: settings.json in this folder. "attachTo" is the title of an item in content/architecture.json.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const heading = [...document.querySelectorAll("#architecture h3")].find((h) => h.textContent.trim() === text.attachTo);
    if (!heading) return;
    const item = heading.parentElement, icon = item.querySelector("i");

    const box = document.createElement("div");
    box.className = "incident";
    box.setAttribute("role", "status");
    document.body.append(box);

    let seen = false, hoverTimer, timers = [];
    const isOpen = () => box.classList.contains("show");
    function close() {
        timers.forEach(clearTimeout);
        timers = [];
        box.classList.remove("show");
        item.classList.remove("incident-down", "incident-ok");
    }
    function play() {
        close();
        seen = true;
        window.Eggs?.found("incident");
        const title = document.createElement("strong"), x = document.createElement("button");
        title.textContent = text.title;
        x.type = "button";
        x.textContent = "×";
        x.setAttribute("aria-label", "Close");
        box.replaceChildren(title, x);
        const place = item.getBoundingClientRect();
        box.classList.toggle("on-right", place.left + place.width / 2 < window.innerWidth / 2);   // never covers the item itself
        box.classList.add("show");
        item.classList.add("incident-down");
        const later = (ms, run) => timers.push(setTimeout(run, ms));
        text.steps.forEach((step, i) => later(i * 900, () => {
            const line = document.createElement("p"), time = document.createElement("time");
            time.textContent = new Date().toLocaleTimeString("en-GB");
            line.append(time, step);
            box.append(line);
            if (i === text.steps.length - 1) item.classList.replace("incident-down", "incident-ok");
        }));
        later((text.steps.length - 1) * 900 + 1800, close);
    }
    // by mouse it plays once, so it does not nag someone who is reading; a click or tap plays it again
    item.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !seen) hoverTimer = setTimeout(play, 400); });
    item.addEventListener("pointerleave", (e) => {
        clearTimeout(hoverTimer);
        if (e.pointerType === "mouse" && isOpen()) timers.push(setTimeout(() => { if (!box.matches(":hover")) close(); }, 700));   // gone soon after the mouse leaves
    });
    item.addEventListener("click", play);
    box.addEventListener("click", close);   // the whole alert closes it, not only the ×
    document.addEventListener("click", (e) => { if (isOpen() && !item.contains(e.target)) close(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

    window.Eggs?.hint({ egg: "incident", target: icon, side: "above", text: text.hint });
})();
