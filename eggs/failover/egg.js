// Hover or tap the "Cross-account AWS infrastructure" item: a region goes down and the traffic moves to the other one.
// Text and on/off: settings.json in this folder. "attachTo" is the title of an item in content/architecture.json.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const heading = [...document.querySelectorAll("#architecture h3")].find((h) => h.textContent.trim() === text.attachTo);
    if (!heading) return;
    const item = heading.parentElement, icon = item.querySelector("i");

    const dots = (way) => [0, 1, 2].map((n) => `<circle class="fo-dot" r="4" style="animation-delay: ${-n * 0.5}s"></circle>`).join("").replace(/^/, `<g class="fo-${way}">`) + "</g>";
    const scene = document.createElement("div");
    scene.className = "fo-scene";
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `<svg viewBox="2 0 352 72" preserveAspectRatio="xMinYMin meet">
        <path class="fo-line fo-line1" d="M92 36 C160 36 190 17 262 17"></path>
        <path class="fo-line fo-line2" d="M92 36 C160 36 190 55 262 55"></path>
        ${dots("one")}${dots("two")}
        <rect class="fo-box" x="2" y="20" width="90" height="32" rx="9"></rect><text x="47" y="41"></text>
        <rect class="fo-box fo-r1" x="262" y="2" width="90" height="30" rx="9"></rect><text x="307" y="22"></text>
        <rect class="fo-box fo-r2" x="262" y="40" width="90" height="30" rx="9"></rect><text x="307" y="60"></text>
    </svg><p></p>`;
    [text.from, ...text.regions].forEach((label, i) => { scene.querySelectorAll("text")[i].textContent = label; });
    const caption = scene.querySelector("p");
    item.classList.add("fo-item");
    item.append(scene);

    let timers = [];
    function stop() {
        timers.forEach(clearTimeout);
        timers = [];
        item.classList.remove("fo-on");
        timers.push(setTimeout(() => item.classList.remove("fo-play", "fo-down", "fo-moved"), 450));   // the picture keeps its last state while it fades out
    }
    function play() {
        timers.forEach(clearTimeout);
        timers = [];
        item.classList.remove("fo-down", "fo-moved");
        item.classList.add("fo-play");
        window.Eggs?.found("failover");
        caption.textContent = text.steps[0];
        item.classList.add("fo-on");
        const later = (ms, run) => timers.push(setTimeout(run, ms));
        later(1500, () => { item.classList.add("fo-down"); caption.textContent = text.steps[1]; });
        later(2600, () => { item.classList.add("fo-moved"); caption.textContent = text.steps[2]; });
        later(6000, stop);
    }
    if (window.matchMedia("(hover: none)").matches) item.addEventListener("click", () => item.classList.contains("fo-on") ? stop() : play());
    else {
        item.addEventListener("pointerenter", () => timers.push(setTimeout(play, 150)));   // ignores a mouse just passing by
        item.addEventListener("pointerleave", stop);
    }
    window.Eggs?.hint({ egg: "failover", target: icon, side: "above", text: text.hint });
})();
