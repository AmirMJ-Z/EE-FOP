document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".recording-card").forEach((card) => {
        const video = card.querySelector(".recording-video");
        const playButton = card.querySelector(".recording-play");
        const watchButton = card.querySelector(".recording-watch");

        if (!video || !playButton) return;

        const play = () => {
            if (video.classList.contains("is-playing")) return;

            const iframe = document.createElement("iframe");

            iframe.src = `${video.dataset.video}?autoplay=true`;
            iframe.title = card.querySelector("h3")?.textContent || "Lecture recording";
            iframe.allow =
                "accelerometer; gyroscope; autoplay; encrypted-media; picture-in-picture;";
            iframe.allowFullscreen = true;

            video.replaceChildren(iframe);
            video.classList.add("is-playing");
        };

        playButton.addEventListener("click", play);
        video.addEventListener("click", play);

        watchButton?.addEventListener("click", play);
    });
});
