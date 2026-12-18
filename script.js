document.addEventListener("DOMContentLoaded", () => {
    /* =========================================
       MENU LATERAL
    ========================================= */

    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const menuOverlay = document.getElementById("menuOverlay");
    const sideMenu = document.getElementById("sideMenu");
    const closeBtn = document.getElementById("sideMenuCloseBtn");
    const menuLinks = document.querySelectorAll(".menu-link");

    function openMenu() {
        menuOverlay.classList.add("active");
        sideMenu.classList.add("active");
        document.body.style.overflow = "hidden";
    }

    function closeMenu() {
        menuOverlay.classList.remove("active");
        sideMenu.classList.remove("active");
        document.body.style.overflow = "";
    }

    if (hamburgerBtn && menuOverlay && sideMenu && closeBtn) {
        hamburgerBtn.addEventListener("click", openMenu);
        closeBtn.addEventListener("click", closeMenu);
        menuOverlay.addEventListener("click", closeMenu);

        menuLinks.forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (
                event.key === "Escape" &&
                sideMenu.classList.contains("active")
            ) {
                closeMenu();
            }
        });
    }


