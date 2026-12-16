// Experience section. Wide screens show one job at a time; on phones each job opens and closes on its own.
(function () {
    const section = document.getElementById("experience");
    const jobs = [...section.querySelectorAll(".job")];
    const tabs = jobs.map((job) => job.querySelector(".job-tab"));
    const all = document.getElementById("jobs-all");
    const phone = window.matchMedia("(max-width: 768px)");

    function sync() {
        jobs.forEach((job, i) => tabs[i].setAttribute("aria-expanded", job.classList.contains(phone.matches ? "open" : "current")));
        const on = phone.matches ? jobs.every((job) => job.classList.contains("open")) : section.classList.contains("show-all");
        all.setAttribute("aria-pressed", on);
        all.textContent = on ? "Show less" : "Show all";
    }

    tabs.forEach((tab, i) => {
        tab.addEventListener("click", () => {
            if (phone.matches) jobs[i].classList.toggle("open");
            else jobs.forEach((job, n) => job.classList.toggle("current", n === i));
            sync();
        });
        tab.addEventListener("keydown", (e) => {
            const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
            if (!step || !tabs[i + step]) return;
            e.preventDefault();
            tabs[i + step].focus();
            if (!phone.matches) tabs[i + step].click();
        });
    });

    all.addEventListener("click", () => {
        const on = all.getAttribute("aria-pressed") !== "true";
        if (phone.matches) jobs.forEach((job, i) => job.classList.toggle("open", on || i === 0));
        else section.classList.toggle("show-all", on);
        sync();
    });

    phone.addEventListener("change", sync);
    sync();
})();
