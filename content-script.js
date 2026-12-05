const closeButton = document.querySelector(".ytp-gated-actions-overlay-miniplayer-close-button ytp-button");
const ytdApp = document.querySelector("ytd-app");

function closeMiniplayer(event) {
    if (event.key === "Escape") {
        closeButton.click();
    }
}

if (ytdApp.hasAttribute("miniplayer-is-active")) {
    document.addEventListener('keydown', closeMiniplayer);
}