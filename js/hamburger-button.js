const menu = document.getElementById("primary-navigation")
const siteNav = document.getElementById("site-navigation")
const toggleButton = document.getElementById("hamburger-button")

toggleButton.addEventListener("click", function expandMenu(){
    console.log("hello");
    if (toggleButton.getAttribute("aria-expanded") === false) {
        toggleButton.setAttribute("aria-expanded", true);
        siteNav.classList.toggle("expanded");
    }
    else {
        toggleButton.setAttribute("aria-expanded", false);
        siteNav.classList.toggle("expanded");
    }
})