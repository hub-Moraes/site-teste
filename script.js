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
            category: "Branding · Direção de arte",
            description:
                "Mais do que desenhar uma marca, o trabalho foi construir uma linguagem capaz de acompanhar ideias em movimento. Identidade, tipografia e direção de arte se articulam em um sistema visual coeso, pensado para transitar entre experiências digitais e aplicações físicas.",
            cover: "public/purpose/writing/animacao.mp4",
            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "MISSION X",
            category: "Design editorial",
            description:
                "Um projeto editorial nasce do encontro entre conteúdo, ritmo e composição. A direção gráfica organiza a informação em uma estrutura modular, explorando tipografia, proporção e espaços de respiro para criar uma leitura fluida, com personalidade da primeira à última página.",
            cover: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "ORLAE",
            category: "Design digital · Interface",
            description:
                "Uma interface precisa orientar sem interromper. Neste projeto, a linguagem visual e a organização dos componentes trabalham juntas para transformar dados e interações em uma experiência clara, consistente e intuitiva — com atenção especial à hierarquia, à navegação e ao uso em ambiente digital.",
            cover: "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "LED FORUM",
            category: "Comunicação visual · Evento",
            description:
                "Para o LEDForum, a comunicação visual se desdobra em uma linguagem gráfica que acompanha o evento em seus diferentes pontos de contato. A proposta combina clareza de informação e presença visual para apresentar conteúdos, destacar temas e construir uma experiência coerente antes e durante o encontro.",
            cover: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "SOCIAL MEDIA",
            category: "Social media · Direção criativa",
            description:
                "Uma presença digital consistente depende de mais do que publicações isoladas. O projeto organiza direção de arte, composição e narrativa em um conjunto de peças que mantém unidade visual enquanto adapta a mensagem aos formatos e ritmos das redes sociais.",
            cover: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "SFS FINS",
            category: "Identidade visual · Aplicações",
            description:
                "A identidade de uma marca também se constrói nos detalhes que chegam ao público. Aqui, o sistema visual se traduz em aplicações e materiais de comunicação, equilibrando consistência, legibilidade e reconhecimento em diferentes suportes.",
            cover: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "SHOES STREETWEAR",
            category: "Direção de arte · Produto",
            description:
                "Uma apresentação de produto pode carregar a atitude de toda uma cultura. O projeto explora a estética streetwear para aproximar o universo dos sneakers de uma linguagem visual direta, expressiva e conectada ao comportamento urbano.",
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
                const safeCategory = escapeHTML(project.category);
                const safeDescription = escapeHTML(project.description);
                const totalSlides = String(media.length).padStart(2, "0");

                return `
                    <article
                        class="project-showcase"
                        id="project-${projectIndex + 1}"
                        aria-label="${safeTitle} — projeto ${projectIndex + 1}"
                    >
                        <aside class="project-showcase-rail" aria-label="Projeto">
                            <h2 class="project-showcase-rail-title">${safeTitle}</h2>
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
