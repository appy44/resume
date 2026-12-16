// Theme toggle, remembered between visits
function toggleTheme() {
    const night = document.getElementById('mode-toggle').checked;
    document.documentElement.setAttribute('data-theme', night ? 'night' : '');
    try { localStorage.setItem('theme', night ? 'night' : 'day'); } catch (e) {}
}
document.getElementById('mode-toggle').checked = document.documentElement.getAttribute('data-theme') === 'night';

// Hire Me modal typewriter
const HM = {
    lines: JSON.parse(document.getElementById("hm-lines").textContent),   // text: content/hire-me.json
    timer: null,
    last: null,
    modal: document.getElementById("hm-modal"),
    output: document.getElementById("hm-output"),

    open() {
        this.last = document.activeElement;
        this.modal.style.display = "flex";
        this.modal.querySelector(".hm-close").focus();
        clearTimeout(this.timer);
        const chars = [...this.lines.join("\n")];
        let i = 0;
        const done = () => {
            // the typed email address becomes a working link
            this.output.innerHTML = this.output.innerHTML.replace(/[\w.+-]+@[\w-]+\.[\w.]+/, '<a href="mailto:$&">$&</a>');
        };
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
            this.output.textContent = chars.join("");
            return done();
        }
        this.output.textContent = "";
        const type = () => {
            this.output.textContent += chars[i];
            const pause = chars[i] === "\n" ? 400 : 30;   // typing speed, in milliseconds
            if (++i < chars.length) this.timer = setTimeout(type, pause);
            else done();
        };
        type();
    },

    close() {
        clearTimeout(this.timer);
        this.modal.style.display = "none";
        if (this.last) this.last.focus();
    }
};
HM.modal.addEventListener("click", (e) => { if (e.target === HM.modal) HM.close(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && HM.modal.style.display === "flex") HM.close(); });

// Right-click blocker
$(document).on("contextmenu", function (e) {
    e.preventDefault();
    const toast = $("#rightClickToast");
    toast.stop(true, true).fadeIn(200).delay(2000).fadeOut(400);
});

// Block dev tools access
document.addEventListener("keydown", function (e) {
    if (
        e.key === "F12" ||
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J")) ||
        (e.ctrlKey && e.key === "U")
    ) {
        e.preventDefault();
        alert("Hello Detective !. Developer tools are off-limits 😅");
    }
});

// Googly eyes
(function () {
    const eyes = document.querySelectorAll('.eye');
    const clamp = (val, min, max) => Math.max(min, Math.min(max, val));
    const radius = 8;

    function moveEyes(x, y) {
        eyes.forEach(eye => {
            const pupil = eye.querySelector('.pupil');
            const rect = eye.getBoundingClientRect();
            const eyeCenterX = rect.left + rect.width / 2;
            const eyeCenterY = rect.top + rect.height / 2;

            const angle = Math.atan2(y - eyeCenterY, x - eyeCenterX);
            const pupilX = clamp(Math.round(radius * Math.cos(angle)), -8, 8);
            const pupilY = clamp(Math.round(radius * Math.sin(angle)), -8, 8);

            pupil.style.transform = `translate(${pupilX}px, ${pupilY}px)`;
        });
    }

    document.addEventListener('mousemove', (e) => {
        moveEyes(e.clientX, e.clientY);
    });

    document.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
            const touch = e.touches[0];
            moveEyes(touch.clientX, touch.clientY);
        }
    });

    document.addEventListener('mouseleave', () => {
        document.querySelectorAll('.pupil').forEach(p => {
            p.style.transform = 'translate(0, 0)';
        });
    });
})();
