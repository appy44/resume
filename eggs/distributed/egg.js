// Hover or tap the "Distributed systems" item: one request comes in, the nodes work on it together,
// the results are combined at the first node, and that node sends one answer back. Then everything stops.
// Text and on/off: settings.json in this folder. "attachTo" is the title of an item in content/architecture.json.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const heading = [...document.querySelectorAll("#architecture h3")].find((h) => h.textContent.trim() === text.attachTo);
    if (!heading) return;
    const item = heading.parentElement, icon = item.querySelector("i");

    const user = [66, 29];
    const nodes = [[148, 29], [204, 15], [204, 43], [264, 15], [264, 43], [320, 29]];   // node 0 is the one that talks to the user
    const links = [[0, 1], [0, 2], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 5]];

    // the flow, step by step: every message in a step travels at the same time
    const hop = 400, travel = 750, start = 350;
    const ask = [[[0, 1], [0, 2]], [[1, 3], [2, 4], [1, 2]], [[3, 5], [4, 5]]];
    const answer = [[[5, 3], [5, 4]], [[3, 1], [4, 2]], [[1, 0], [2, 0]]];
    const working = start + travel, combined = working + (ask.length + answer.length) * hop, reply = combined + 350, done = reply + travel;

    const dot = (from, to, at, time, kind) => `<circle class="ds-dot ${kind}" r="${time === hop ? 3.5 : 4.5}" style="offset-path: path('M${from} L${to}'); animation-duration: ${time}ms; animation-delay: ${at}ms"></circle>`;
    const inside = (steps, from, kind) => steps.map((step, i) => step.map(([a, b]) => dot(nodes[a], nodes[b], from + i * hop, hop, kind)).join("")).join("");
    const lit = [0, 1, 1, 2, 2, 3].map((step) => working + step * hop);   // when each node gets its first message

    const scene = document.createElement("div");
    scene.className = "ds-scene";
    scene.setAttribute("aria-hidden", "true");
    scene.innerHTML = `<svg viewBox="0 0 350 58" preserveAspectRatio="xMinYMin meet">
        <rect class="ds-system" x="122" y="1" width="226" height="56" rx="16" style="animation-delay: ${done}ms"></rect>
        <path class="ds-link" d="M${user} L122 29"></path>
        ${links.map(([a, b]) => `<path class="ds-link" d="M${nodes[a]} L${nodes[b]}"></path>`).join("")}
        ${dot(user, nodes[0], start, travel, "ds-ask")}
        ${inside(ask, working, "ds-ask")}${inside(answer, working + ask.length * hop, "ds-answer")}
        ${dot(nodes[0], user, reply, travel, "ds-answer")}
        ${nodes.map(([x, y], i) => `<circle class="ds-node" cx="${x}" cy="${y}" r="9" style="animation-delay: ${lit[i]}ms"></circle>`).join("")}
        <circle class="ds-ring" cx="${nodes[0][0]}" cy="${nodes[0][1]}" r="9" style="animation-delay: ${combined}ms"></circle>
        <rect class="ds-user" x="0" y="14" width="66" height="30" rx="9" style="animation-delay: ${done}ms"></rect><text x="33" y="34"></text>
    </svg>`;
    scene.querySelector("text").textContent = text.user;
    item.classList.add("ds-item");
    item.append(scene);

    let timers = [];
    function stop() {
        timers.forEach(clearTimeout);
        timers = [];
        item.classList.remove("ds-on");
        timers.push(setTimeout(() => item.classList.remove("ds-play"), 450));   // the picture keeps its last state while it fades out
    }
    function play() {
        timers.forEach(clearTimeout);
        timers = [];
        item.classList.remove("ds-play");
        void item.offsetWidth;   // lets the steps start again from the beginning
        item.classList.add("ds-play");
        window.Eggs?.found("distributed");
        item.classList.add("ds-on");
        timers.push(setTimeout(stop, done + 1600));
    }
    if (window.matchMedia("(hover: none)").matches) item.addEventListener("click", () => item.classList.contains("ds-on") ? stop() : play());
    else {
        item.addEventListener("pointerenter", () => timers.push(setTimeout(play, 150)));   // ignores a mouse just passing by
        item.addEventListener("pointerleave", stop);
    }
    window.Eggs?.hint({ egg: "distributed", target: icon, side: "above", text: text.hint });
})();
