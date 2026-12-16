// Hobby cards: they come alive on hover, keyboard focus or tap. Text: content/hobbies.json, drawings: css/hobbies.css
// Rolls a football across the page. Also used by the typed word "goal" in js/easter-eggs.js
function kickBall() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelector(".page-ball")) return;
    const ball = document.createElement("div");
    ball.className = "page-ball";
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

(function () {
    const cards = [...document.querySelectorAll(".hobby")];
    let timer;
    function only(card) {
        clearTimeout(timer);
        for (const c of cards) c.classList.toggle("on", c === card);
    }
    for (const card of cards) {
        const start = () => {
            if (card.classList.contains("on")) return;
            only(card);
            if (card.dataset.effect === "football") kickBall();
        };
        card.addEventListener("pointerenter", (e) => { if (e.pointerType === "mouse") start(); });
        card.addEventListener("pointerleave", (e) => { if (e.pointerType === "mouse") only(null); });
        card.addEventListener("focus", () => { if (card.matches(":focus-visible")) start(); });
        card.addEventListener("blur", () => only(null));
        card.addEventListener("click", () => {
            if (card.classList.contains("on")) { if (card.dataset.effect === "football") kickBall(); return; }
            start();
            timer = setTimeout(() => only(null), 5000);   // a tap plays it for 5 seconds
        });
    }
})();
