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
                "public/purpose/fast-space-food/IMG_6163-2.jpg",
                "public/purpose/fast-space-food/IMG_6193-2.jpg",
                "public/purpose/fast-space-food/IMG_6235-2.jpg",
                "public/purpose/fast-space-food/IMG_6249-2.jpg",
                "public/purpose/fast-space-food/IMG_6460-2.jpg",
                "public/purpose/fast-space-food/IMG_6465-2.jpg",
                "public/purpose/fast-space-food/IMG_6478-2.jpg",
                "public/purpose/fast-space-food/IMG_6491-2.jpg",
                "public/purpose/fast-space-food/IMG_6506-2.jpg",
                "public/purpose/fast-space-food/amostra1.jpg",
                "public/purpose/fast-space-food/animacao.mp4",
                "public/purpose/fast-space-food/dedos-marcianos.png",
                "public/purpose/fast-space-food/espaguete.png",
                "public/purpose/fast-space-food/gorro.png",
                "public/purpose/fast-space-food/mb_c1.jpg",
                "public/purpose/fast-space-food/mb_g1.jpg",
                "public/purpose/fast-space-food/mb_m1.jpg",
                "public/purpose/fast-space-food/mb_p.jpg",
                "public/purpose/fast-space-food/pc_c.jpg",
                "public/purpose/fast-space-food/pc_g.jpg",
                "public/purpose/fast-space-food/pc_m.jpg",
                "public/purpose/fast-space-food/pc_p.jpg",
                "public/purpose/fast-space-food/pirulito.png",
                "public/purpose/fast-space-food/sopa-astronauta.png",
                "public/purpose/skate/video.mp4",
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
       PROJECT SHOWCASE AND INDIVIDUAL PROJECT PAGES
    ========================================= */

    const projectsShowcase = document.getElementById("projectsShowcase");
    const projectDetail = document.getElementById("projectDetail");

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

    function getProjectSlug(project) {
        return project.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
    }

    function getProjectMedia(project) {
        return (project.gallery || []).filter(
            (source, index, sources) => Boolean(source) && sources.indexOf(source) === index,
        );
    }

    function isVideoSource(source) {
        return /\.(mp4|webm|ogg)(\?.*)?$/i.test(source);
    }

    function renderProjectShowcase() {
        if (!projectsShowcase) return;

        projectsShowcase.innerHTML = projectsData.map((project, projectIndex) => {
            const media = getProjectMedia(project);
            const cover = media.find((source) => !isVideoSource(source));
            if (!cover) return "";

            const title = escapeHTML(project.title);
            const year = escapeHTML(project.year);
            const slug = getProjectSlug(project);

            return `
                <article class="project-showcase" id="project-${projectIndex + 1}" aria-label="${title} — project ${projectIndex + 1}">
                    <aside class="project-showcase-rail" aria-label="Project">
                        <h2 class="project-showcase-rail-title">${title}</h2>
                    </aside>
                    <div class="project-showcase-main">
                        <a class="project-cover-link" href="projects/${slug}.html" aria-label="View ${title} project">
                            <div class="project-cover-image">
                                <img src="${escapeHTML(cover)}" alt="${title} project cover" loading="${projectIndex < 2 ? "eager" : "lazy"}">
                                <span class="project-cover-cta">View project <span>↗</span></span>
                            </div>
                        </a>
                        <div class="project-showcase-caption">
                            <div class="project-showcase-text-column">
                                <p class="project-showcase-column-copy">${escapeHTML(project.description)}</p>
                            </div>
                            <span class="project-showcase-timeline-year" aria-label="Year ${year}">${year}</span>
                        </div>
                    </div>
                </article>
            `;
        }).join("");
    }

    function renderProjectDetail() {
        if (!projectDetail) return;

        const requestedSlug = document.body.dataset.project;
        const project = projectsData.find((item) => getProjectSlug(item) === requestedSlug);

        if (!project) {
            projectDetail.innerHTML = `
                <section class="project-not-found">
                    <p>PROJECT NOT FOUND</p>
                    <h1>This project is unavailable.</h1>
                    <a href="../index.html#projects">Back to all projects ↗</a>
                </section>
            `;
            return;
        }

        const title = escapeHTML(project.title.charAt(0).toUpperCase() + project.title.slice(1).toLowerCase());
        document.title = `${project.title} | Lucas Moraes`;

        const purposeCollections = [
            {
                title: "Fast Space Food",
                eyebrow: "Visual identity & campaign",
                cover: "public/purpose/fast-space-food/FAST SPACE FOOD.jpg",
                description: "A playful fast-food universe imagined beyond Earth. An intergalactic visual language brings together expressive characters, food-inspired graphics and bold applications to create a humorous and memorable identity.",
                files: [
                    "IMG_6163-2.jpg","IMG_6193-2.jpg","IMG_6235-2.jpg","IMG_6249-2.jpg",
                    "IMG_6460-2.jpg","IMG_6465-2.jpg","IMG_6478-2.jpg","IMG_6491-2.jpg",
                    "IMG_6506-2.jpg","amostra1.jpg","animacao.mp4","dedos-marcianos.png",
                    "espaguete.png","gorro.png","mb_c1.jpg","mb_g1.jpg","mb_m1.jpg",
                    "mb_p.jpg","pc_c.jpg","pc_g.jpg","pc_m.jpg","pc_p.jpg","pirulito.png",
                    "sopa-astronauta.png"
                ]
            },
            {
                title: "Authentic",
                eyebrow: "Brand identity & applications",
                cover: "public/purpose/authentic/AUTHENTIC1.jpg",
                description: "A visual identity built around authenticity and a distinctive point of view. The collection explores graphic elements, color and typography across a coordinated set of brand applications.",
                files: ["Sem Título-2.jpg","lava.png","mb_b1.jpg","mb_p1.jpg","mb_pa1.jpg","pc_b.jpg","pc_p.jpg","pc_pa.jpg","pc_sem.jpg"]
            },
            {
                title: "Linguage",
                eyebrow: "Visual identity & editorial applications",
                cover: "public/purpose/linguage/hand.jpg",
                description: "An exploration of visual language through image-making, typography and applied identity. The pieces form a consistent graphic system across different formats and contexts.",
                files: ["Copy of DSC07409.jpg","DSC07640.jpg","DSC07763.jpg","DSC08232.jpg","mb_b1.jpg","mb_v1.jpg","pc_b.jpg","pc_v.jpg"]
            },
            {
                title: "Oldschool",
                eyebrow: "Photography & art direction",
                cover: "public/purpose/oldschool/IMG_1954.JPG",
                description: "A photographic collection with an intentionally nostalgic atmosphere. The images focus on texture, character and spontaneous moments, brought together through a consistent art direction.",
                files: ["IMG_1955.JPG","IMG_9259.jpg","IMG_9264.jpg","IMG_9266.jpg","IMG_9267.jpg","IMG_9272.jpg","IMG_9325.jpg","IMG_9336.jpg","IMG_9338.jpg","IMG_9363.jpg","IMG_9374.jpg","IMG_9379.jpg","IMG_9462.jpg","IMG_9466.jpg"]
            },
            {
                title: "Skate",
                eyebrow: "Motion & visual culture",
                cover: "public/purpose/foto1.jpg",
                description: "A visual study inspired by skate culture, movement and street energy. The collection translates this attitude into a short moving-image piece.",
                files: ["video.mp4"]
            },
            {
                title: "Writing",
                eyebrow: "Typography & graphic experiments",
                cover: "public/purpose/writing/cap.png",
                description: "A typographic exploration that treats lettering as image. Graphic compositions and motion bring together expressive forms, rhythm and visual experimentation.",
                files: ["animacao.mp4","mb_r1.jpg","mb_ro1.jpg","mb_v1.jpg","pc_r.jpg","pc_ro.jpg","pc_v.jpg","stamp.png","street writing.jpg"]
            }
        ];

        const renderMedia = (source, collectionTitle, index) => {
            const safeSource = escapeHTML(source.startsWith("public/") ? "../" + source : source);
            if (isVideoSource(source)) {
                return `
                    <figure class="project-detail-media project-detail-video project-detail-video-autoplay">
                        <video src="${safeSource}" autoplay muted loop playsinline preload="metadata" aria-label="${escapeHTML(collectionTitle)} video ${index + 1}"></video>
                        <button class="project-detail-sound-toggle" type="button" aria-label="Activate sound" title="Activate sound" aria-pressed="false">
                            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5 6"></path></svg>
                        </button>
                    </figure>
                `;
            }
            return `
                <figure class="project-detail-media">
                    <img src="${safeSource}" alt="${escapeHTML(collectionTitle)} — image ${index + 1}" loading="lazy">
                </figure>
            `;
        };

        const purposeContent = purposeCollections.map((collection, collectionIndex) => {
            const cover = "../" + collection.cover;
            const gallery = collection.files.map((file) =>
                renderMedia("public/purpose/" + collection.title.toLowerCase().replace(/ /g, "-") + "/" + file, collection.title, collectionIndex)
            ).join("");
            return `
                <section class="purpose-collection-section" aria-label="${escapeHTML(collection.title)} collection">
                    <div class="purpose-collection-intro">
                        <div class="purpose-collection-image">
                            <img src="${cover}" alt="${escapeHTML(collection.title)} collection cover" loading="${collectionIndex === 0 ? "eager" : "lazy"}">
                        </div>
                        <div class="purpose-collection-copy">
                            <p class="purpose-collection-eyebrow">${escapeHTML(collection.eyebrow)}</p>
                            <h2>${escapeHTML(collection.title)}</h2>
                            <p>${escapeHTML(collection.description)}</p>
                        </div>
                    </div>
                    <div class="project-detail-gallery purpose-collection-gallery" aria-label="${escapeHTML(collection.title)} images and videos">
                        ${gallery}
                    </div>
                </section>
            `;
        }).join("");

        const regularMedia = getProjectMedia(project).filter((source) => !source.includes("/fast-space-food/") && !source.includes("/authentic/") && !source.includes("/linguage/") && !source.includes("/oldschool/") && !source.includes("/skate/") && !source.includes("/writing/") && source !== "public/purpose/capa.jpg");
        const regularGallery = regularMedia.length
            ? `<section class="project-detail-gallery purpose-collection-gallery" aria-label="Additional Purpose project material">${regularMedia.map((source, index) => renderMedia(source, title, index)).join("")}</section>`
            : "";

        projectDetail.innerHTML = `
            <header class="project-detail-header">
                <a class="project-back-link" href="../index.html#projects"><span class="project-back-chevron" aria-label="Back to all projects">‹</span></a>
                <h1 class="project-detail-page-title">${title}</h1>
            </header>
            ${requestedSlug === "purpose" ? purposeContent + regularGallery : `
                <section class="project-detail-gallery" aria-label="${title} project gallery">
                    ${getProjectMedia(project).map((source, index) => renderMedia(source, title, index)).join("")}
                </section>
            `}
            <footer class="project-detail-footer">
                <a href="../index.html#projects">← Back to selected projects</a>
                <a href="../index.html#contact">Get in touch ↗</a>
            </footer>
        `;

        projectDetail.querySelectorAll(".project-detail-sound-toggle").forEach((button) => {
            button.addEventListener("click", () => {
                const video = button.closest(".project-detail-video-autoplay")?.querySelector("video");
                if (!video) return;
                video.muted = !video.muted;
                button.setAttribute("aria-pressed", String(!video.muted));
                button.setAttribute("aria-label", video.muted ? "Activate sound" : "Mute sound");
                button.setAttribute("title", video.muted ? "Activate sound" : "Mute sound");
                button.innerHTML = video.muted
                    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5-6"></path></svg>'
                    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.5 5.5a9 9 0 0 1 0 13"></path></svg>';
            });
        });
    }

    renderProjectShowcase();
    renderProjectDetail();
});
