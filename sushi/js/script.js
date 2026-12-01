document.addEventListener("DOMContentLoaded", () => {
    const burger = document.getElementById("burger");
    const navList = document.getElementById("nav-list");

    burger.addEventListener("click", () => {
        navList.classList.toggle("active");
    });
});