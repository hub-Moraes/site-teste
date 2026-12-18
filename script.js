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

    /* =========================================
       ANIMAÇÃO DE ENTRADA
    ========================================= */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        observer.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.02,
            },
        );

        revealElements.forEach((element) => {
            observer.observe(element);
        });
    } else {
        revealElements.forEach((element) => {
            element.classList.add("active");
        });
    }

    /* =========================================
       REFLEXO CONTÍNUO NO TEXTO
    ========================================= */

    const glassText = document.querySelector(".glass-text");

    if (glassText) {
        const duration = 5000;
        const startTime = performance.now();

        function animateReflection(currentTime) {
            const elapsed = (currentTime - startTime) % duration;
            const progress = elapsed / duration;

            const position = 100 - progress * 100;

            glassText.style.setProperty("--shine-position", `${position}%`);

            requestAnimationFrame(animateReflection);
        }

        requestAnimationFrame(animateReflection);
    }

    /* =========================================
       DADOS DOS PROJETOS
    ========================================= */

    const projectsData = [
        {
            title: "PURPOSE",
            category: "Co Fundador, Branding & Direção de Arte",
            description:
                "Desenvolvimento completo de identidade visual, sistema tipográfico e direção de arte para estúdio criativo contemporâneo. O projeto buscou equilibrar formas orgânicas e rigor geométrico para transmitir sofisticação e clareza em pontos de contato físicos e digitais.",
            client: "Purpose Company",
            year: "2020",
            cover: "public/purpose/writing/animacao.mp4",
            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "MISSION X",
            category: "Design Editorial",
            description:
                "Direção editorial, grid modular e projeto gráfico para publicação impressa e digital focada em arquitetura minimalista e design industrial. Cada página foi estruturada para valorizar o respiro visual e o ritmo de leitura.",
            client: "Editora Forma",
            year: "2026",
            cover: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "ORLAE",
            category: "Interface & Produto",
            description:
                "Design de interface e sistema de componentes para aplicativo de performance e acompanhamento físico. Foco em microinterações fluidas, hierarquia de informação imediata e modo escuro nativo.",
            client: "Kinetix Labs",
            year: "2025",
            cover: "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "LED FORUM",
            category: "MISSION X",
            description:
                "Criação de linha de embalagens, rótulos e universo visual para torrefação de cafés especiais. O design combina texturas táteis, tipografia expressiva e códigos cromáticos para diferenciar cada perfil sensorial.",
            client: "Nômade Torrefação",
            year: "2025",
            cover: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "SOCIAL MEDIA",
            category: "Direção Criativa",
            description:
                "Posicionamento visual, direção fotográfica e plataforma digital para escritório de arquitetura contemporânea. O conceito parte da solidez do concreto e da incidência de luz natural sobre superfícies brutas.",
            client: "Monolith Arquitetura",
            year: "2025",
            cover: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "SFS FINS",
            category: "Rebranding",
            description:
                "Reposicionamento estratégico de marca para empresa de tecnologia B2B, traduzindo soluções complexas em uma linguagem visual limpa, confiável e orientada à conversão.",
            client: "Vértice Tech",
            year: "2024",
            cover: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "SHOES STREETWEAR",
            category: "Web Design",
            description:
                "Experiência web imersiva para lançamento de linha de equipamentos de áudio de alta fidelidade. Renderizações de produto integradas à narrativa visual de rolagem.",
            client: "Solis Acoustics",
            year: "2024",
            cover: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
            ],
        },
    ];

    /* =========================================
       CARROSSEIS INDEPENDENTES DOS PROJETOS
    ========================================= */

    const projectsShowcase = document.getElementById("projectsShowcase");

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, (character) => {
            const entities = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            };

            return entities[character];
        });
    }

    function getProjectMedia(project) {
        const coverIsLocalAndUnavailable =
            typeof project.cover === "string" &&
            /^(\.\/)?public\//i.test(project.cover);

        const cover = coverIsLocalAndUnavailable ? [] : [project.cover];

        return [...cover, ...(project.gallery || [])].filter(
            (source, index, sources) =>
                Boolean(source) && sources.indexOf(source) === index,
        );
    }

    function createProjectSlide(source, project, index) {
        const safeSource = escapeHTML(source);
        const safeTitle = escapeHTML(project.title);
        const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(source);
        const activeClass = index === 0 ? " is-active" : "";
        const ariaHidden = index === 0 ? "false" : "true";

        const media = isVideo
            ? `<video
                    src="${safeSource}"
                    muted
                    loop
                    playsinline
                    preload="metadata"
                    aria-label="Vídeo do projeto ${safeTitle}"
                ></video>`
            : `<img
                    src="${safeSource}"
                    alt="${safeTitle} — material ${index + 1}"
                    loading="${index === 0 ? "eager" : "lazy"}"
                />`;

        return `<div
            class="project-carousel-slide${activeClass}"
            data-slide-index="${index}"
            aria-hidden="${ariaHidden}"
        >${media}</div>`;
    }

    function renderProjectShowcase() {
        if (!projectsShowcase) return;

        projectsShowcase.innerHTML = projectsData
            .map((project, projectIndex) => {
                const media = getProjectMedia(project);

                if (media.length === 0) return "";

                const safeTitle = escapeHTML(project.title);
                const safeClient = escapeHTML(project.client);
                const safeYear = escapeHTML(project.year);
                const safeCategory = escapeHTML(project.category);
                const safeDescription = escapeHTML(project.description);
                const totalSlides = String(media.length).padStart(2, "0");

                return `
                    <article
                        class="project-showcase"
                        id="project-${projectIndex + 1}"
                        aria-label="${safeTitle} — projeto ${projectIndex + 1}"
                    >
                        <aside class="project-showcase-rail">
                            <span class="project-showcase-rail-title">
                                ${safeTitle} · ${safeClient} · ${safeYear}
                            </span>
                        </aside>

                        <div class="project-showcase-main">
                            <div
                                class="project-carousel"
                                data-active-index="0"
                                tabindex="0"
                                role="region"
                                aria-label="Carrossel de materiais do projeto ${safeTitle}"
                            >
                                <div class="project-carousel-track">
                                    ${media
                                        .map((source, index) =>
                                            createProjectSlide(source, project, index),
                                        )
                                        .join("")}
                                </div>

                                <div class="project-carousel-controls">
                                    <button
                                        class="project-carousel-arrow"
                                        type="button"
                                        data-direction="-1"
                                        aria-label="Material anterior de ${safeTitle}"
                                    >&#8249;</button>
                                    <button
                                        class="project-carousel-arrow"
                                        type="button"
                                        data-direction="1"
                                        aria-label="Próximo material de ${safeTitle}"
                                    >&#8250;</button>
                                </div>

                                <span
                                    class="project-carousel-count"
                                    aria-live="polite"
                                >01 / ${totalSlides}</span>
                            </div>

                            <div class="project-showcase-caption">
                                <div class="project-showcase-copy">
                                    <span class="project-showcase-category">
                                        ${safeCategory}
                                    </span>
                                    <p class="project-showcase-description">
                                        ${safeDescription}
                                    </p>
                                </div>

                                <div class="project-showcase-meta">
                                    <div class="project-showcase-meta-item">
                                        <span>Cliente</span>
                                        <strong>${safeClient}</strong>
                                    </div>
                                    <div class="project-showcase-meta-item">
                                        <span>Ano</span>
                                        <strong>${safeYear}</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");

        projectsShowcase.querySelectorAll(".project-carousel").forEach((carousel) => {
            const slides = Array.from(
                carousel.querySelectorAll(".project-carousel-slide"),
            );
            const counter = carousel.querySelector(".project-carousel-count");

            if (slides.length <= 1) {
                carousel
                    .querySelectorAll(".project-carousel-arrow")
                    .forEach((button) => (button.hidden = true));
            }

            function showSlide(nextIndex) {
                if (slides.length === 0) return;

                const normalizedIndex =
                    (nextIndex + slides.length) % slides.length;

                slides.forEach((slide, index) => {
                    const isActive = index === normalizedIndex;
                    const video = slide.querySelector("video");

                    slide.classList.toggle("is-active", isActive);
                    slide.setAttribute("aria-hidden", String(!isActive));

                    if (video) {
                        if (isActive) {
                            const playPromise = video.play();

                            if (playPromise && typeof playPromise.catch === "function") {
                                playPromise.catch(() => {
                                    // O carrossel continua utilizável mesmo sem autoplay.
                                });
                            }
                        } else {
                            video.pause();
                        }
                    }
                });

                carousel.dataset.activeIndex = String(normalizedIndex);

                if (counter) {
                    counter.textContent =
                        `${String(normalizedIndex + 1).padStart(2, "0")} / ${String(slides.length).padStart(2, "0")}`;
                }
            }

            carousel
                .querySelectorAll(".project-carousel-arrow")
                .forEach((button) => {
                    button.addEventListener("click", () => {
                        const currentIndex = Number(
                            carousel.dataset.activeIndex || 0,
                        );
                        const direction = Number(button.dataset.direction || 1);

                        showSlide(currentIndex + direction);
                    });
                });

            carousel.addEventListener("keydown", (event) => {
                if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") {
                    return;
                }

                event.preventDefault();

                const currentIndex = Number(
                    carousel.dataset.activeIndex || 0,
                );

                showSlide(currentIndex + (event.key === "ArrowRight" ? 1 : -1));
            });

            let touchStartX = 0;

            carousel.addEventListener(
                "touchstart",
                (event) => {
                    touchStartX = event.changedTouches[0]?.screenX || 0;
                },
                { passive: true },
            );

            carousel.addEventListener(
                "touchend",
                (event) => {
                    const touchEndX = event.changedTouches[0]?.screenX || 0;
                    const distance = touchEndX - touchStartX;

                    if (Math.abs(distance) < 45) return;

                    const currentIndex = Number(
                        carousel.dataset.activeIndex || 0,
                    );

                    showSlide(currentIndex + (distance < 0 ? 1 : -1));
                },
                { passive: true },
            );

            showSlide(0);
        });
    }

    renderProjectShowcase();

});
