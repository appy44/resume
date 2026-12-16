// A small feature flag switch at the end of one job point. Turning it on gives that job card a new look.
// Text and on/off: settings.json in this folder. "attachTo" is the "company" of a job in content/experience.json,
// "afterPoint" is a word from the point that the switch follows.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const company = [...document.querySelectorAll("#experience .job-co")].find((c) => c.textContent.trim() === text.attachTo);
    if (!company) return;
    const panel = company.closest(".job-panel");
    const point = [...panel.querySelectorAll(".job-work li")].find((li) => li.textContent.toLowerCase().includes(text.afterPoint.toLowerCase()));
    if (!point) return;

    const button = document.createElement("button"), track = document.createElement("span"), label = document.createElement("span");
    button.type = "button";
    button.className = "flag";
    button.setAttribute("role", "switch");
    track.className = "flag-track";
    label.setAttribute("role", "status");
    button.append(track, label);
    point.append(" ", button);

    function set(on) {
        panel.classList.toggle("flag-on", on);
        button.setAttribute("aria-checked", on);
        label.textContent = on ? text.on : text.off;
    }
    button.addEventListener("click", () => set(button.getAttribute("aria-checked") !== "true"));
    set(false);
})();
