
// Menampilkan pesan ketika website dibuka
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to Atika's Portfolio!");

});

// Menutup menu navbar setelah salah satu menu diklik
const navLinks = document.querySelectorAll(".nav-link");
const navbarMenu = document.querySelector(".navbar-collapse");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {

        if (navbarMenu.classList.contains("show")) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarMenu);
            bsCollapse.hide();
        }

    });
});
