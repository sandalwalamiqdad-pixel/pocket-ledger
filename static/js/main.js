// main.js — students will add JavaScript here as features are built

// Video modal (landing page): opened by the "See how it works" button
(function () {
    const modal = document.getElementById("video-modal");
    const openButton = document.getElementById("video-modal-open");
    if (!modal || !openButton) return;

    openButton.addEventListener("click", function (event) {
        event.preventDefault();

        // Fill the space left by the hidden scrollbar so the page doesn't shift
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        document.body.style.paddingRight = scrollbarWidth + "px";
        document.body.classList.add("modal-open");

        const iframe = modal.querySelector("iframe");
        iframe.src = iframe.dataset.src;
        modal.showModal();
    });

    document.getElementById("video-modal-close").addEventListener("click", function () {
        modal.close();
    });

    // The box fills the dialog, so a click on the dialog itself is on the overlay
    modal.addEventListener("click", function (event) {
        if (event.target === modal) modal.close();
    });

    // Clicking the video moves keyboard focus into YouTube's frame, where this page
    // can't see Escape. Take focus back after a click, but not when the user tabbed
    // in, so the player's controls stay usable by keyboard.
    let tabbedLast = false;
    document.addEventListener("keydown", function (event) {
        tabbedLast = event.key === "Tab";
    });
    document.addEventListener("pointerdown", function () {
        tabbedLast = false;
    });
    window.addEventListener("blur", function () {
        setTimeout(function () {
            const inVideo = document.activeElement === modal.querySelector("iframe");
            if (modal.open && inVideo && !tabbedLast) {
                document.getElementById("video-modal-close").focus();
            }
        }, 0);
    });

    // Runs however the modal was closed, including the browser's own Escape handling
    modal.addEventListener("close", function () {
        // Swap in a copy with no src: this stops the video at once and, unlike
        // blanking src in place, adds no extra step to the Back button history
        const iframe = modal.querySelector("iframe");
        const emptyIframe = iframe.cloneNode();
        emptyIframe.removeAttribute("src");
        iframe.replaceWith(emptyIframe);

        document.body.classList.remove("modal-open");
        document.body.style.paddingRight = "";
    });
})();
