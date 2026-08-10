// =========================================
// MOBILE NAVIGATION
// =========================================

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.addEventListener("click", function () {

    navLinks.classList.toggle("active");

});


// =========================================
// CLOSE MENU AFTER CLICKING A LINK
// =========================================

const links = document.querySelectorAll(".nav-links a");

links.forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("active");

    });

});


// =========================================
// NAVBAR SHADOW ON SCROLL
// =========================================

window.addEventListener("scroll", function () {

    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {

        navbar.style.boxShadow =
            "0 4px 20px rgba(0, 0, 0, 0.12)";

    } else {

        navbar.style.boxShadow =
            "0 2px 15px rgba(0, 0, 0, 0.08)";

    }

});
