document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".recording-card").forEach((card) => {
        const video = card.querySelector(".recording-video");
        const playButton = card.querySelector(".recording-play");
        const watchButton = card.querySelector(".recording-watch");

        if (!video || !playButton) return;

        const play = () => {
            if (video.classList.contains("is-playing")) return;

            const iframe = document.createElement("iframe");

            iframe.src = video.dataset.video;
            iframe.title =
                card.querySelector("h3")?.textContent || "Lecture recording";

            iframe.allow =
                "autoplay; encrypted-media; picture-in-picture; fullscreen";

            iframe.allowFullscreen = true;
            iframe.loading = "lazy";
            iframe.referrerPolicy = "strict-origin-when-cross-origin";

            video.replaceChildren(iframe);
            video.classList.add("is-playing");
        };

        playButton.addEventListener("click", play);
        watchButton?.addEventListener("click", play);
    });
});
