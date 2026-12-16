// Soft click when hovering a skill, after the first click on the page
let soundReady = false;

// Allow sound after user interaction
window.addEventListener("click", () => {
    soundReady = true;
});

$(document).ready(function () {
    const toneMap = {};

    $('.skill-chip').each(function () {
        const tone = $(this).data('tone');
        if (!toneMap[tone]) {
            toneMap[tone] = new Audio(`sounds/${tone}.mp3`);
            toneMap[tone].volume = 1;
        }

        $(this).on('mouseenter', function () {
            if (soundReady && toneMap[tone]) {
                toneMap[tone].currentTime = 0;
                toneMap[tone].play().catch(() => {
                    console.warn(`🔇 ${tone}.mp3 blocked`);
                });
            }
        });
    });
});
