// The browser tab shows a message while the visitor is on another tab. Text and on/off: settings.json in this folder.
(function () {
    const text = JSON.parse(document.currentScript.dataset.settings);
    const title = document.title;
    let timer;
    document.addEventListener("visibilitychange", () => {
        clearTimeout(timer);
        document.title = document.hidden ? text.away : text.back;
        if (!document.hidden) timer = setTimeout(() => { document.title = title; }, 1500);
    });
})();
