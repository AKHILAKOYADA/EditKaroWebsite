// FILTERING
const filterBtns = document.querySelectorAll("#filters .btn");
const cards = document.querySelectorAll(".card");

filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        document.querySelector("#filters .active").classList.remove("active");
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        cards.forEach(card => {
            const cat = card.dataset.category;

            if (filter === "all" || cat === filter) {
                card.style.display = "block";
            } else {
                card.style.display = "none";
            }
        });
    });
});

// LIGHTBOX (Play on Thumbnail Click)
const playThumbs = document.querySelectorAll(".play-btn");
const modal = document.getElementById("modal");
const closeBtn = document.getElementById("close");
const lbVideo = document.getElementById("lbVideo");
const lbTitle = document.getElementById("lbTitle");

// OPEN VIDEO
playThumbs.forEach(thumb => {
    thumb.addEventListener("click", () => {
        const src = thumb.getAttribute("data-src");
        const title = thumb.getAttribute("data-title");

        lbVideo.src = src;
        lbTitle.textContent = title;

        modal.classList.add("show");
        document.body.style.overflow = "hidden";
    });
});

// CLOSE VIDEO
closeBtn.addEventListener("click", closeModal);
modal.addEventListener("click", e => {
    if (e.target.classList.contains("overlay")) closeModal();
});

function closeModal() {
    modal.classList.remove("show");
    lbVideo.pause();
    lbVideo.currentTime = 0;
    lbVideo.src = "";
    document.body.style.overflow = "auto";
}

// SCROLL DOWN BUTTON
const scrollBtn = document.getElementById("scrollDownBtn");

scrollBtn.addEventListener("click", () => {
    window.scrollTo({
        top: window.innerHeight,
        behavior: "smooth"
    });
});

window.addEventListener("scroll", () => {
    scrollBtn.classList.toggle("hide", window.scrollY > 100);
});
