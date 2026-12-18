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
            descriptionBlocks: [
                {
                    heading: "UMA IDENTIDADE COM PROPÓSITO",
                    text: "O projeto parte da construção de uma linguagem própria, capaz de traduzir ideias e posicionamento em uma presença visual reconhecível.",
                },
                {
                    heading: "SISTEMA E APLICAÇÕES",
                    text: "Tipografia e direção de arte se articulam em um sistema coeso, pensado para manter consistência em diferentes contextos, do ambiente digital às aplicações físicas.",
                },
            ],
            cover: "public/purpose/writing/animacao.mp4",
            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "MISSION X",
            descriptionBlocks: [
                {
                    heading: "RITMO EDITORIAL",
                    text: "Conteúdo, composição e narrativa orientam a construção de uma experiência de leitura que valoriza tanto a informação quanto a expressão visual.",
                },
                {
                    heading: "HIERARQUIA E RESPIRO",
                    text: "A direção gráfica organiza cada página por meio de tipografia, proporção e espaços de respiro, criando continuidade e personalidade ao longo da publicação.",
                },
            ],
            cover: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "ORLAE",
            descriptionBlocks: [
                {
                    heading: "CLAREZA NA EXPERIÊNCIA",
                    text: "O projeto busca tornar a interação mais simples e intuitiva, organizando informações de maneira clara e criando uma jornada digital fácil de acompanhar.",
                },
                {
                    heading: "SISTEMA DE INTERFACE",
                    text: "Linguagem visual, hierarquia e componentes trabalham em conjunto para dar unidade à interface e manter uma experiência consistente durante a navegação.",
                },
            ],
            cover: "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "LED FORUM",
            descriptionBlocks: [
                {
                    heading: "UMA LINGUAGEM PARA O EVENTO",
                    text: "A comunicação visual foi pensada para acompanhar o LEDForum em seus diferentes pontos de contato, conectando informação, conteúdo e identidade em uma mesma narrativa.",
                },
                {
                    heading: "PRESENÇA E CONTINUIDADE",
                    text: "A direção gráfica equilibra clareza e impacto visual para destacar temas e organizar a comunicação antes e durante o encontro.",
                },
            ],
            cover: "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85",
            ],
        },

        {
            title: "SOCIAL MEDIA",
            descriptionBlocks: [
                {
                    heading: "NARRATIVA VISUAL",
                    text: "Cada peça faz parte de uma comunicação maior. A direção de arte organiza imagens, mensagens e composições para criar uma presença reconhecível nas redes sociais.",
                },
                {
                    heading: "UNIDADE ENTRE FORMATOS",
                    text: "O sistema visual preserva consistência sem tornar as publicações repetitivas, adaptando a linguagem a diferentes formatos, temas e ritmos de comunicação.",
                },
            ],
            cover: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "SFS FINS",
            descriptionBlocks: [
                {
                    heading: "IDENTIDADE EM CADA DETALHE",
                    text: "A identidade visual ganha força quando se mantém reconhecível em todos os pontos de contato. O projeto explora essa continuidade por meio de aplicações e materiais de comunicação.",
                },
                {
                    heading: "CONSISTÊNCIA E LEGIBILIDADE",
                    text: "O sistema busca equilibrar clareza, reconhecimento e coerência visual, permitindo que a marca se apresente de forma consistente em diferentes suportes.",
                },
            ],
            cover: "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1400&q=85",
            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
            ],
        },

        {
            title: "SHOES STREETWEAR",
            descriptionBlocks: [
                {
                    heading: "CULTURA E EXPRESSÃO",
                    text: "A apresentação do produto parte do universo streetwear, aproximando o design dos sneakers de uma linguagem visual expressiva e conectada à cultura urbana.",
                },
                {
                    heading: "DIREÇÃO DE ARTE",
                    text: "Composição e atmosfera trabalham para valorizar o produto e traduzir a atitude da coleção em uma apresentação visual direta, contemporânea e marcante.",
                },
            ],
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
                                        class="project-carousel-arrow is-previous"
                                        type="button"
                                        data-direction="-1"
                                        aria-label="Material anterior de ${safeTitle}"
                                        hidden
                                    ><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M15 18 9 12 15 6"/></svg></button>
                                    <button
                                        class="project-carousel-arrow is-next"
                                        type="button"
                                        data-direction="1"
                                        aria-label="Próximo material de ${safeTitle}"
                                    ><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M9 18 15 12 9 6"/></svg></button>
                                </div>
                            </div>

                            <div class="project-showcase-caption">
                                ${(project.descriptionBlocks || [])
                                    .map((block) => `
                                        <section class="project-showcase-text-column">
                                            <h3 class="project-showcase-column-title">${escapeHTML(block.heading)}</h3>
                                            <p class="project-showcase-column-copy">${escapeHTML(block.text)}</p>
                                        </section>
                                    `)
                                    .join("")}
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

                const previousArrow = carousel.querySelector(".project-carousel-arrow.is-previous");
                if (previousArrow) {
                    previousArrow.hidden = normalizedIndex === 0;
                }
            }

            carousel
                .querySelectorAll(".project-carousel-arrow")
                .forEach((arrow) => {
                    arrow.addEventListener("click", () => {
                        const currentIndex = Number(
                            carousel.dataset.activeIndex || 0,
                        );
                        const direction = Number(arrow.dataset.direction || 1);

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
