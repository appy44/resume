// A small feature flag switch inside one job card. Turning it on gives that card a new look.
// Text and on/off: settings.json in this folder. "attachTo" is the "company" of a job in content/experience.json.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const company = [...document.querySelectorAll("#experience .job-co")].find((c) => c.textContent.trim() === text.attachTo);
    if (!company) return;
    const panel = company.closest(".job-panel");

    const part = (tag, className, content = "") => {
        const el = document.createElement(tag);
        el.className = className;
        el.textContent = content;
        return el;
    };
    const button = part("button", "flag");
    button.type = "button";
    button.setAttribute("role", "switch");
    const state = part("span", "flag-state");
    button.append(part("span", "flag-track"), part("span", "flag-name", text.flag), state);
    const note = part("p", "flag-note");
    note.setAttribute("role", "status");
    panel.querySelector(".job-facts").append(button, note);

    function set(on) {
        panel.classList.toggle("flag-on", on);
        button.setAttribute("aria-checked", on);
        state.textContent = on ? text.on : text.off;
        note.textContent = on ? text.note : "";
    }
    button.addEventListener("click", () => set(button.getAttribute("aria-checked") !== "true"));
    set(false);
})();
