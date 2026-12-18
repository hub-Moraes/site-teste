document.addEventListener("DOMContentLoaded", () => {
    /* =========================================
       MENU LATERAL
    ========================================= */

    const hamburgerBtn = document.getElementById("hamburgerBtn");
    const menuOverlay = document.getElementById("menuOverlay");
    const sideMenu = document.getElementById("sideMenu");
    const closeBtn = document.getElementById("sideMenuCloseBtn");
    const menuLinks = document.querySelectorAll(".menu-link");

    if (hamburgerBtn && menuOverlay && sideMenu && closeBtn) {
        const setMenuState = (isOpen) => {
            menuOverlay.classList.toggle("active", isOpen);
            sideMenu.classList.toggle("active", isOpen);
            hamburgerBtn.setAttribute("aria-expanded", String(isOpen));
            hamburgerBtn.setAttribute(
                "aria-label",
                isOpen ? "Menu aberto" : "Abrir menu"
            );
            menuOverlay.setAttribute("aria-hidden", String(!isOpen));
            sideMenu.setAttribute("aria-hidden", String(!isOpen));
            document.body.classList.toggle("menu-is-open", isOpen);

            if (isOpen) {
                closeBtn.focus();
            } else {
                hamburgerBtn.focus();
            }
        };

        const openMenu = () => setMenuState(true);
        const closeMenu = () => setMenuState(false);

        hamburgerBtn.addEventListener("click", openMenu);
        closeBtn.addEventListener("click", closeMenu);
        menuOverlay.addEventListener("click", closeMenu);

        menuLinks.forEach((link) => {
            link.addEventListener("click", closeMenu);
        });

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && sideMenu.classList.contains("active")) {
                closeMenu();
            }
        });
    }


