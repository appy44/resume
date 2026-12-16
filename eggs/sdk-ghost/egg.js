// The "Platform SDKs" text drifts away like a ghost and the SDKs appear in its place.
// Computer: hover, then scroll or click for the next one. Phone: tap for the next one. The ghosts float above the text, so the box never changes size.
// Text and on/off: settings.json in this folder. "attachTo" is the title of an item in content/architecture.json.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const heading = [...document.querySelectorAll("#architecture h3")].find((h) => h.textContent.trim() === text.attachTo);
    if (!heading) return;
    const item = heading.parentElement, icon = item.querySelector("i");
    item.classList.add("ghost-item");

    const touch = window.matchMedia("(hover: none)").matches;
    const ghosts = text.sdks.map((sdk, i) => {
        const ghost = document.createElement("div"), name = document.createElement("p"), does = document.createElement("p");
        ghost.className = "ghost";
        name.className = "ghost-name";
        name.textContent = sdk.name;
        does.textContent = sdk.does;
        ghost.append(name, does);
        if (text.sdks.length > 1) {
            const more = document.createElement("p");
            more.className = "ghost-more";
            more.textContent = `${i + 1}/${text.sdks.length} · ${touch ? text.nextOnPhone : text.next}`;
            ghost.append(more);
        }
        item.append(ghost);
        return ghost;
    });

    let timer, at = -1, shownAt = 0, moved = false, steppedAt = 0;
    function show(n) {   // n = -1 brings the normal text back
        at = n;
        item.classList.toggle("haunted", n >= 0);
        ghosts.forEach((ghost, i) => {
            ghost.classList.toggle("gone", n >= 0 && ghost.classList.contains("here") && i !== n);
            ghost.classList.toggle("here", i === n);
        });
        if (n >= 0) window.Eggs?.found("sdk-ghost");
    }
    const stop = () => { clearTimeout(timer); show(-1); };

    if (touch) {
        item.addEventListener("click", () => show(at + 1 < ghosts.length ? at + 1 : -1));   // after the last one, the normal text returns
        document.addEventListener("click", (e) => { if (at >= 0 && !item.contains(e.target)) stop(); });
    } else {
        item.addEventListener("pointerenter", () => {
            clearTimeout(timer);
            moved = false;
            timer = setTimeout(() => { shownAt = Date.now(); show(0); }, 120);   // ignores a mouse just passing by
        });
        item.addEventListener("pointermove", (e) => { if (e.movementX || e.movementY) moved = true; });
        item.addEventListener("pointerleave", stop);
        item.addEventListener("click", () => { clearTimeout(timer); show((at + 1) % ghosts.length); });
        item.addEventListener("wheel", (e) => {
            // someone scrolling down the page is left alone: the mouse must have moved here and the first SDK must be showing
            if (at < 0 || !moved || Date.now() - shownAt < 300 || e.ctrlKey || !e.deltaY) return;
            const next = at + Math.sign(e.deltaY), settling = Date.now() - steppedAt < 380;   // one step per flick of the wheel or touchpad
            if (!ghosts[next] && !settling) return;   // first or last one: the page scrolls as usual
            e.preventDefault();
            if (settling) return;
            steppedAt = Date.now();
            show(next);
        }, { passive: false });
    }
    window.Eggs?.hint({ egg: "sdk-ghost", target: icon, side: "above", text: text.hint });
})();
