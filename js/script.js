const menuButton = document.querySelector(".navbar-toggler");
const modalMenuItem = document.querySelectorAll(".modal-navbar-item");
const modalMenuDropdown = document.querySelectorAll(".modal-navbar-dropdown-menu");


function openMenu () {
    for(let i=0; i<modalMenuItem.length; i++) {
        modalMenuItem[i].addEventListener("click", () => {
           modalMenuDropdown[i].classList.toggle("reveal");
        });
    };
};

openMenu();

let isMenuOpen = false; 

menuButton.addEventListener("click", () => {
    const overlay = document.querySelector(".overlay");
    
    isMenuOpen = !isMenuOpen; 

    if(isMenuOpen) {
        overlay.style.transform = "translateX(0)";
        overlay.style.opacity = "1";
        menuButton.firstElementChild.setAttribute("src", "./images/icon-close-menu.svg");
    } else {
        overlay.style.transform = "translateX(300px)";
        overlay.style.opacity = "0"; 
        menuButton.firstElementChild.setAttribute("src", "./images/icon-menu.svg");
    }
});

const hero = document.querySelector(".hero-img");
const bannerText = document.querySelector(".banner-text");

let animation = setTimeout(() => {
    hero.style.transform = "translateX(0)";
    hero.style.opacity = "1";

    bannerText.style.transform = "translateX(0)";
    bannerText.style.opacity = "1";
}, 1000);

window.onload = animation();