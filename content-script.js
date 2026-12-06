const ytdApp = document.querySelector("ytd-app");

function closeMiniplayer(event) {
    const closeButton = document.querySelector(".ytp-gated-actions-overlay-miniplayer-close-button.ytp-button");
    console.log("Value of closeButton: ", closeButton);
   
    closeButton.click();
}

document.addEventListener('keydown', (event) => {
    if(event.key === 'Escape' && ytdApp.hasAttribute("miniplayer-is-active"))
        closeMiniplayer();
});