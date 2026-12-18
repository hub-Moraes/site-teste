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
            year: 2018,
            description:
                "O projeto parte da construção de uma linguagem própria, capaz de traduzir ideias e posicionamento em uma presença visual reconhecível. Tipografia e direção de arte se articulam em um sistema coeso, pensado para manter consistência em diferentes contextos, do ambiente digital às aplicações físicas.",

            gallery: [
                "public/purpose/capa.jpg",
                /* fast space food */
                "public/purpose/fast-space-food/animacao.mp4",
                "public/purpose/fast-space-food/amostra1.jpg",
                "public/purpose/skate/video.mp4",
                "public/purpose/fast-space-food/pc_g.jpg",
                "public/purpose/fast-space-food/IMG_6478-2.jpg",
                "public/purpose/fast-space-food/pc_p.jpg",
                "public/purpose/fast-space-food/IMG_6193-2.jpg",
                "public/purpose/fast-space-food/pc_c.jpg",
                "public/purpose/fast-space-food/IMG_6235-2.jpg",
                "public/purpose/fast-space-food/pc_m.jpg",
                "public/purpose/fast-space-food/IMG_6506-2.jpg",
                /* writing */
                "public/purpose/writing/animacao.mp4",
                "public/purpose/writing/amostra1.jpg",
                
            ],
        },
        {
            title: "MISSION X",
            year: 2019,
            description:
                "Conteúdo, composição e narrativa orientam a construção de uma experiência de leitura que valoriza tanto a informação quanto a expressão visual. A direção gráfica organiza cada página por meio de tipografia, proporção e espaços de respiro, criando continuidade e personalidade ao longo da publicação.",

            gallery: [
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1400&q=85",
            ],
        },
        {
            title: "ORLAE",
            year: 2021,
            description:
                "O projeto busca tornar a interação mais simples e intuitiva, organizando informações de maneira clara e criando uma jornada digital fácil de acompanhar. Linguagem visual, hierarquia e componentes trabalham em conjunto para dar unidade à interface e manter uma experiência consistente durante a navegação.",

            gallery: [
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "LED FORUM",
            year: 2022,
            description:
                "A comunicação visual foi pensada para acompanhar o LEDForum em seus diferentes pontos de contato, conectando informação, conteúdo e identidade em uma mesma narrativa. A direção gráfica equilibra clareza e impacto visual para destacar temas e organizar a comunicação antes e durante o encontro.",

            gallery: [
                "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&w=1400&q=85",
            ],
        },
        {
            title: "SOCIAL MEDIA",
            year: 2023,
            description:
                "Cada peça faz parte de uma comunicação maior. A direção de arte organiza imagens, mensagens e composições para criar uma presença reconhecível nas redes sociais. O sistema visual preserva consistência sem tornar as publicações repetitivas, adaptando a linguagem a diferentes formatos, temas e ritmos de comunicação.",

            gallery: [
                "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "SFS FINS",
            year: 2025,
            description:
                "A identidade visual ganha força quando se mantém reconhecível em todos os pontos de contato. O projeto explora essa continuidade por meio de aplicações e materiais de comunicação, equilibrando clareza, reconhecimento e coerência visual para que a marca se apresente de forma consistente em diferentes suportes.",

            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
                "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "SHOES STREETWEAR",
            year: 2026,
            description:
                "A apresentação do produto parte do universo streetwear, aproximando o design dos sneakers de uma linguagem visual expressiva e conectada à cultura urbana. Composição e atmosfera trabalham para valorizar o produto e traduzir a atitude da coleção em uma apresentação visual direta, contemporânea e marcante.",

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
        return (project.gallery || []).filter(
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
                    loop
                    playsinline
                    preload="metadata"
                    aria-label="Vídeo do projeto ${safeTitle}"
                ></video>
                <button class="project-video-sound" type="button" aria-label="Desativar som do vídeo" aria-pressed="true" title="Desativar som">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                        <path d="M11 5 6 9H3v6h3l5 4V5Z"></path>
                        <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
                        <path d="M18.5 5.5a9 9 0 0 1 0 13"></path>
                    </svg>
                </button>`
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
                const safeYear = escapeHTML(project.year);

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
                                            createProjectSlide(
                                                source,
                                                project,
                                                index,
                                            ),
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
                                    ><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="arrow-outline" d="M15 18 9 12 15 6"/><path class="arrow-inner" d="M15 18 9 12 15 6"/></svg></button>
                                    <button
                                        class="project-carousel-arrow is-next"
                                        type="button"
                                        data-direction="1"
                                        aria-label="Próximo material de ${safeTitle}"
                                    ><svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="arrow-outline" d="M9 18 15 12 9 6"/><path class="arrow-inner" d="M9 18 15 12 9 6"/></svg></button>
                                </div>
                            </div>

                            <div class="project-showcase-caption">
                                <div class="project-showcase-text-column">
                                    <p class="project-showcase-column-copy">${escapeHTML(project.description)}</p>
                                </div>
                                <span class="project-showcase-timeline-year" aria-label="Ano ${safeYear}">${safeYear}</span>
                            </div>
                        </div>
                    </article>
                `;
            })
            .join("");

        projectsShowcase
            .querySelectorAll(".project-carousel")
            .forEach((carousel) => {
                const slides = Array.from(
                    carousel.querySelectorAll(".project-carousel-slide"),
                );

                carousel.querySelectorAll(".project-video-sound").forEach((button) => {
                    const video = button.closest(".project-carousel-slide")?.querySelector("video");
                    if (!video) return;

                    // O som começa habilitado; este vídeo recebe ganho adicional.
                    video.muted = false;
                    video.volume = 1;

                    const isWritingAnimation = /public\/purpose\/writing\/animacao\.mp4(?:\?.*)?$/i.test(video.currentSrc || video.src);
                    let audioContext = null;

                    if (isWritingAnimation) {
                        try {
                            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
                            if (AudioContextClass) {
                                audioContext = new AudioContextClass();
                                const sourceNode = audioContext.createMediaElementSource(video);
                                const gainNode = audioContext.createGain();
                                gainNode.gain.value = 2;
                                sourceNode.connect(gainNode);
                                gainNode.connect(audioContext.destination);
                            }
                        } catch (error) {
                            console.warn("Não foi possível amplificar o áudio deste vídeo:", error);
                        }
                    }

                    button.addEventListener("click", () => {
                        if (audioContext && audioContext.state === "suspended") {
                            audioContext.resume();
                        }
                        video.muted = !video.muted;
                        const soundEnabled = !video.muted;
                        button.setAttribute("aria-pressed", String(soundEnabled));
                        button.setAttribute("aria-label", soundEnabled ? "Desativar som do vídeo" : "Ativar som do vídeo");
                        button.title = soundEnabled ? "Desativar som" : "Ativar som";
                        button.innerHTML = soundEnabled
                            ? `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.5 5.5a9 9 0 0 1 0 13"></path></svg>`
                            : `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5 6"></path></svg>`;
                    });
                });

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
                                // Reinicia o vídeo sempre que seu slide volta a ficar ativo.
                                video.currentTime = 0;
                                const playPromise = video.play();

                                if (
                                    playPromise &&
                                    typeof playPromise.catch === "function"
                                ) {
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

                    const previousArrow = carousel.querySelector(
                        ".project-carousel-arrow.is-previous",
                    );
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
                            const direction = Number(
                                arrow.dataset.direction || 1,
                            );

                            showSlide(currentIndex + direction);
                        });
                    });

                carousel.addEventListener("keydown", (event) => {
                    if (
                        event.key !== "ArrowLeft" &&
                        event.key !== "ArrowRight"
                    ) {
                        return;
                    }

                    event.preventDefault();

                    const currentIndex = Number(
                        carousel.dataset.activeIndex || 0,
                    );

                    showSlide(
                        currentIndex + (event.key === "ArrowRight" ? 1 : -1),
                    );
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
