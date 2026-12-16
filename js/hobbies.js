// Hobby cards: they come alive on hover, keyboard focus or tap. Text: content/hobbies.json, drawings: css/hobbies.css
// A football drops in from the left, bounces across the page and leaves on the right. Also used by the typed word "goal" in js/easter-eggs.js
// Three layers keep it smooth: one moves forward at a steady speed, one bounces, one spins.
function kickBall() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || document.querySelector(".page-ball")) return;
    const ball = document.createElement("div");
    ball.className = "page-ball";
    ball.setAttribute("aria-hidden", "true");
    ball.innerHTML = "<div><span>⚽</span></div>";
    document.body.append(ball);
    const bounce = ball.firstChild, spin = bounce.firstChild;

    const top = Math.min(window.innerHeight * 0.5, 380);
    const rising = "cubic-bezier(.333, .667, .667, 1)", falling = "cubic-bezier(.333, 0, .667, .333)";   // the curve of real gravity
    const heights = [0.6, 0.3, 0.13, 0.04];   // each bounce is lower, and so also shorter
    const frames = [{ y: 1, time: 0, easing: falling }];
    let time = 1;
    for (const h of heights) {
        const half = Math.sqrt(h);
        frames.push({ y: 0, time, easing: rising }, { y: h, time: time + half, easing: falling });
        time += 2 * half;
    }
    frames.push({ y: 0, time, easing: "linear" }, { y: 0, time: time + 0.5 });   // rolls out
    const total = time + 0.5;

    const timing = { duration: 3600, fill: "both" };
    bounce.animate(frames.map(({ y, time, easing }) => ({ transform: `translateY(${-top * y}px)`, offset: time / total, easing })), timing);
    spin.animate([{ transform: "rotate(0deg)" }, { transform: "rotate(900deg)" }], timing);
    ball.animate([{ transform: "translateX(0)" }, { transform: `translateX(${window.innerWidth + 140}px)` }], timing).onfinish = () => ball.remove();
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
