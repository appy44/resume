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

    let running = false, seen = false, hoverTimer;
    function play() {
        if (running) return;
        running = seen = true;
        window.Eggs?.found("incident");
        const title = document.createElement("strong");
        title.textContent = text.title;
        box.replaceChildren(title);
        box.classList.add("show");
        item.classList.add("incident-down");
        text.steps.forEach((step, i) => setTimeout(() => {
            const line = document.createElement("p"), time = document.createElement("time");
            time.textContent = new Date().toLocaleTimeString("en-GB");
            line.append(time, step);
            box.append(line);
            if (i === text.steps.length - 1) item.classList.replace("incident-down", "incident-ok");
        }, i * 1400));
        setTimeout(() => {
            box.classList.remove("show");
            item.classList.remove("incident-down", "incident-ok");
            running = false;
        }, text.steps.length * 1400 + 2600);
    }
    // by mouse it plays once, so it does not nag someone who is reading; a click or tap plays it again
    item.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse" && !seen) hoverTimer = setTimeout(play, 400); });
    item.addEventListener("pointerleave", () => clearTimeout(hoverTimer));
    item.addEventListener("click", play);

    window.Eggs?.hint({ egg: "incident", target: icon, side: "above", text: text.hint });
})();
