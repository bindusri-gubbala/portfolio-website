const hamburger = document.querySelector(".hamburger");
const menuBar = document.querySelector(".navbar-menu .menu-bar");

hamburger.addEventListener("click", () => {
    menuBar.classList.toggle("show");
});



function toggleBlog() {
    const fullBlog = document.getElementById("full-blog");
    const btn = event.target;

    if (fullBlog.style.display === "none" || fullBlog.style.display === "") {
        fullBlog.style.display = "block";
        btn.textContent = "Read Less";
    } else {
        fullBlog.style.display = "none";
        btn.textContent = "Read More";
        // scroll card back to top when collapsed
        btn.closest(".blog-card").scrollTo({ top: 0, behavior: "smooth" });
    }
}
