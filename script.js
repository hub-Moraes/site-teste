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
                "Purpose was born from the essence and creative freedom of streetwear culture. Conceived by two dreamers my brother and me the brand came from a desire to create something authentic, explore unconventional ideas and leave our own mark on the world. Its name reflected a belief we held at the time: that this was our purpose.\\n\\nAt the heart of its identity was a mascot: a pink alien who lived by his own rules, indifferent to the conventions and expectations of Earth. This character became the guiding thread of the brand’s communication. Each collection had its own campaign, connected to the mascot’s universe through creative concepts, launch videos and promotional materials.\\n\\nThe visual identity carried the same playful and irreverent spirit. The logo was conceived from an unusual combination: a melting lollipop surrounded by Saturn’s ring. Bringing together playful and cosmic elements, the symbol captured the brand’s personality and connected streetwear culture with Purpose’s laid-back, extraterrestrial aesthetic.\\n\\nPurpose holds a special place in my journey. It was my first encounter with Design and the starting point of a passion that changed the way I saw creativity. It gave me the freedom to experiment, create and, above all, begin to recognize myself as a creative professional.\\n\\nThe brand was managed by the two of us: my brother led the marketing, while I was responsible for the entire creative direction and visual development. Every piece presented in this project was conceived and produced exclusively by me.",

            gallery: [
                "public/purpose/capa.jpg",
            ],
        },
        {
            title: "SOCIAL MIZO",
            slug: "social-mizo",
            year: 2020,
            description:
                "This project presents a selection of social media materials created for different clients during my time at Mizo, a marketing agency. Working with brands across a range of industries meant engaging with distinct audiences, positioning strategies and visual languages, and developing creative solutions tailored to each one. In addition to designing communication materials, I was also responsible for developing each client’s visual identity, building consistent visual communication aligned with the essence of every brand.",

            gallery: [
                "public/social-mizo/capa-mizo.webp",
            ],
        },
        {
            title: "Shoes streetwear",
            slug: "shoes-streetwear",
            year: 2023,
            description:
                "Shoes Streetwear was my first UX/UI Design project for a web platform, developed as an e-commerce experience focused on footwear from the streetwear universe. I was responsible for the platform’s entire visual and structural concept, from designing the interfaces to defining the browsing experience, while my teammates handled the implementation of the system’s logic and functionalities.",

            gallery: [
                "public/shoes-streetwear/capa.png",
            ],
        },
        {
            title: "Mission X",
            slug: "mission-x",
            year: 2024,
            description:
                "A comunicação visual foi pensada para acompanhar o LEDForum em seus diferentes pontos de contato, conectando informação, conteúdo e identidade em uma mesma narrativa. A direção gráfica equilibra clareza e impacto visual para destacar temas e organizar a comunicação antes e durante o encontro.",

            gallery: [
                "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "Social Mundial Lux",
            slug: "social-mundial-lux",
            year: 2026,
            description:
                "A identidade visual ganha força quando se mantém reconhecível em todos os pontos de contato. O projeto explora essa continuidade por meio de aplicações e materiais de comunicação, equilibrando clareza, reconhecimento e coerência visual para que a marca se apresente de forma consistente em diferentes suportes.",

            gallery: [
                "https://images.unsplash.com/photo-1634942537034-2531766767d1?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "LedForum",
            slug: "led-forum",
            year: 2026,
            description:
                "A apresentação do produto parte do universo streetwear, aproximando o design dos sneakers de uma linguagem visual expressiva e conectada à cultura urbana. Composição e atmosfera trabalham para valorizar o produto e traduzir a atitude da coleção em uma apresentação visual direta, contemporânea e marcante.",

            gallery: [
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "Embalagens",
            slug: "embalagens",
            year: 2026,
            description:
                "A apresentação do produto parte do universo streetwear, aproximando o design dos sneakers de uma linguagem visual expressiva e conectada à cultura urbana. Composição e atmosfera trabalham para valorizar o produto e traduzir a atitude da coleção em uma apresentação visual direta, contemporânea e marcante.",

            gallery: [
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
            ],
        },
        {
            title: "Catálogo",
            slug: "catalogo",
            year: 2027,
            description:
                "A apresentação do produto parte do universo streetwear, aproximando o design dos sneakers de uma linguagem visual expressiva e conectada à cultura urbana. Composição e atmosfera trabalham para valorizar o produto e traduzir a atitude da coleção em uma apresentação visual direta, contemporânea e marcante.",

            gallery: [
                "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=85",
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
        return project.slug || project.title.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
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
            const cover = project.cover || media[0];
            if (!cover) return "";

            const title = escapeHTML(project.title);
            const coverIsVideo = isVideoSource(cover);
            const coverMarkup = coverIsVideo
                ? `<video src="${escapeHTML(cover)}" autoplay muted loop playsinline preload="metadata" aria-label="${title} project cover"></video>`
                : `<img src="${escapeHTML(cover)}" alt="${title} project cover" loading="${projectIndex < 2 ? "eager" : "lazy"}">`;
            const year = escapeHTML(project.year);
            const slug = getProjectSlug(project);
            const descriptionMarkup = slug === "purpose"
                ? project.description.split("\\n\\n").map((paragraph) => `<p class="project-showcase-column-copy">${escapeHTML(paragraph.trim())}</p>`).join("")
                : `<p class="project-showcase-column-copy">${escapeHTML(project.description)}</p>`;

            return `
                <article class="project-showcase" id="project-${projectIndex + 1}" aria-label="${title} — project ${projectIndex + 1}">
                    <aside class="project-showcase-rail" aria-label="Project">
                        <h2 class="project-showcase-rail-title">${title}</h2>
                    </aside>
                    <div class="project-showcase-main">
                        <div class="project-cover-frame">
                            <a class="project-cover-link" href="projects/${slug}.html" aria-label="View ${title} project">
                                <div class="project-cover-image">
                                    ${coverMarkup}
                                    <span class="project-cover-cta">View project <span>↗</span></span>
                                </div>
                            </a>
                            ${coverIsVideo ? '<button class="project-cover-sound" type="button" aria-label="Activate sound" title="Activate sound" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5 6"></path></svg></button>' : ""}
                        </div>
                        <div class="project-showcase-caption">
                            <div class="project-showcase-text-column">
                                ${descriptionMarkup}
                            </div>
                            <span class="project-showcase-timeline-year" aria-label="Year ${year}">${year}</span>
                        </div>
                    </div>
                </article>
            `;
        }).join("");

        const alignProjectTitles = () => {
            projectsShowcase.querySelectorAll(".project-showcase").forEach((article) => {
                const rail = article.querySelector(".project-showcase-rail");
                const title = article.querySelector(".project-showcase-rail-title");
                const cover = article.querySelector(".project-cover-frame");
                if (!rail || !title || !cover) return;

                // Remove the rail as an intermediate positioning context.
                // The title must use the article as its containing block.
                article.style.position = "relative";
                rail.style.position = "static";
                title.style.position = "absolute";
                title.style.transform = "rotate(180deg)";
                title.style.margin = "0";
                title.style.right = "auto";
                title.style.bottom = "auto";
                title.style.left = "0px";
                title.style.top = "0px";

                const articleRect = article.getBoundingClientRect();
                const coverRect = cover.getBoundingClientRect();
                const titleRect = title.getBoundingClientRect();

                const coverLeft = coverRect.left - articleRect.left;
                const coverTop = coverRect.top - articleRect.top;

                title.style.left = (coverLeft - titleRect.width) + "px";
                title.style.top = (coverTop + (coverRect.height - titleRect.height) / 2) + "px";
            });
        };

        alignProjectTitles();
        if (!window.projectTitleAlignmentResizeBound) {
            window.addEventListener("resize", alignProjectTitles);
            window.projectTitleAlignmentResizeBound = true;
        }
        projectsShowcase.querySelectorAll(".project-cover-frame img").forEach((image) => {
            if (!image.complete) image.addEventListener("load", alignProjectTitles, { once: true });
        });

        projectsShowcase.querySelectorAll(".project-cover-sound").forEach((button) => {
            button.addEventListener("click", (event) => {
                event.preventDefault();
                event.stopPropagation();
                const video = button.closest(".project-cover-frame")?.querySelector("video");
                if (!video) return;
                video.muted = !video.muted;
                button.setAttribute("aria-pressed", String(!video.muted));
                button.setAttribute("aria-label", video.muted ? "Activate sound" : "Mute sound");
                button.setAttribute("title", video.muted ? "Activate sound" : "Mute sound");
                button.innerHTML = video.muted
                    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5 6"></path></svg>'
                    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.5 5.5a9 9 0 0 1 0 13"></path></svg>';
            });
        });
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

        const socialMizoClients = [
            { title: "Armazém Garagem Bar", folder: "armazem", count: 9 },
            { title: "Centro Nacional", folder: "cn", count: 4 },
            { title: "Fundação Premium", folder: "fundacao_premium", count: 4 },
            { title: "Mizo Marketing", folder: "mizo", count: 12 },
            { title: "Celeiro", folder: "celeiro", count: 6 },
            { title: "Dr. Bernardo", folder: "dr_bernardo", count: 5 },
            { title: "Fundação", folder: "fundacao", count: 5 },
            { title: "Hospital da Plástica de Curitiba", folder: "hpc", count: 5 },
            { title: "Lipo Concept", folder: "lipo", count: 9 },
            { title: "Hospital Pietà", folder: "pieta", count: 4 },
            { title: "Pietà Concept", folder: "pieta_concept", count: 5 },
            { title: "PTA Corretora de Seguros", folder: "pta", count: 6 },
        ];

        const purposeCollections = [
            {
                title: "Fast Space Food",
                eyebrow: "Campaign",
                cover: "public/purpose/fast-space-food/animacao.mp4",
                description: "The collection was conceived around the idea of ​​an intergalactic fast-food joint an establishment located in space that offers a menu as unusual as the universe it inhabits. Options include astronaut soup and pasta with meteor meatballs combinations that explore the concept of space in a fun and creative way. The idea is to transport the fast-food concept to an extraterrestrial setting, blending gastronomy, science fiction, and a sense of humor into a lighthearted visual identity.",
                files: [
                    "IMG_6163-2.jpg","IMG_6193-2.jpg","IMG_6235-2.jpg","IMG_6249-2.jpg",
                    "IMG_6460-2.jpg","IMG_6465-2.jpg","IMG_6491-2.jpg",
                    "IMG_6506-2.jpg","amostra1.jpg","IMG_6478-2.jpg","dedos-marcianos.png",
                    "espaguete.png","gorro.png","mb_c1.jpg","mb_g1.jpg","mb_m1.jpg",
                    "mb_p.jpg","pirulito.png",
                    "sopa-astronauta.png","video.mp4"
                ]
            },
            {
                title: "Old School",
                folder: "oldschool",
                eyebrow: "Campaign",
                cover: "public/purpose/oldschool/Old school Animação.mp4",
                description: "The collection was developed with inspiration from old-school aesthetics, bringing a visual approach that revisits classic and timeless references. The pieces feature a more neutral color palette, creating a balanced and versatile composition, with an identity that values simplicity and the influence of vintage fashion.",
                files: ["IMG_1954.JPG","IMG_1955.JPG","IMG_9259.jpg","IMG_9264.jpg","IMG_9266.jpg","IMG_9267.jpg","IMG_9272.jpg","IMG_9325.jpg","IMG_9336.jpg","IMG_9338.jpg","IMG_9363.jpg","IMG_9374.jpg","IMG_9379.jpg","IMG_9462.jpg","IMG_9466.jpg"]
            },
            {
                title: "Street Writing",
                folder: "writing",
                eyebrow: "Campaign",
                cover: "public/purpose/writing/animacao.mp4",
                description: "Inspired by street writing, better known as graffiti, the collection brings the essence of urban culture and its artistic expression into the pieces. Developed as a summer collection, it consists exclusively of T-shirts, exploring graffiti-inspired visual elements and references to convey attitude, authenticity and the identity of streetwear culture.",
                files: ["stamp.png","mb_r1.jpg","mb_ro1.jpg","mb_v1.jpg","cap.png",]
            },
            {
                title: "Linguage",
                eyebrow: "Campaign",
                cover: "public/purpose/linguage/Copy of DSC07409.jpg",
                description: "Inspired by sign language, the collection led to the development of a distinctive visual communication system for Purpose. The concept was to create an exclusive language using symbols and graphic elements connected to the brand’s visual identity, turning its visual codes into a form of expression and a link to the streetwear universe.",
                files: ["DSC07640.jpg","DSC07763.jpg","DSC08232.jpg","DSC07354.jpg","DSC07845.jpg","DSC08098.jpg","DSC08178.jpg","DSC08204.jpg","DSC07742.jpg","mb_b1.jpg","mb_v1.jpg",]
            },
            {
                title: "Authentic",
                eyebrow: "Campaign",
                cover: "public/purpose/authentic/lava.png",
                description: "The collection set out to develop a symbolic graphic element that would represent Purpose’s visual identity in an authentic and recognizable way. Using a single artwork as a starting point, we created different print designs, exploring variations in color and context while maintaining a consistent aesthetic. The idea was to strengthen the brand identity through a recurring visual element that connects the different pieces and reinforces its personality.",
                files: ["Sem Título-2.jpg","mb_b1.jpg","mb_p1.jpg","mb_pa1.jpg",]
            },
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
            const coverSource = collection.cover.startsWith("public/") ? "../" + collection.cover : collection.cover;
            const coverIsVideo = isVideoSource(collection.cover);
            const coverMarkup = coverIsVideo
                ? `<video src="${escapeHTML(coverSource)}" autoplay muted loop playsinline preload="metadata" aria-label="${escapeHTML(collection.title)} collection cover"></video><button class="project-detail-sound-toggle" type="button" aria-label="Activate sound" title="Activate sound" aria-pressed="false"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5 6"></path></svg></button>`
                : `<img src="${escapeHTML(coverSource)}" alt="${escapeHTML(collection.title)} collection cover" loading="${collectionIndex === 0 ? "eager" : "lazy"}">`;
            const gallery = collection.files.map((file) =>
                renderMedia("public/purpose/" + (collection.folder || collection.title.toLowerCase().replace(/ /g, "-")) + "/" + file, collection.title, collectionIndex)
            ).join("");
            return `
                <section class="purpose-collection-section" aria-label="${escapeHTML(collection.title)} collection">
                    <div class="purpose-collection-intro">
                        <div class="purpose-collection-image${coverIsVideo ? " project-detail-video-autoplay" : ""}">
                            ${coverMarkup}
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

        const socialMizoContent = socialMizoClients.map((client, clientIndex) => {
            const folderPath = "public/social-mizo/" + client.folder + "/";
            const coverSource = "../" + folderPath + "foto.jpg";
            const gallery = Array.from(
                { length: client.count },
                (_, index) => folderPath + (index + 1) + ".jpg"
            );
            return `
                <section class="purpose-collection-section social-mizo-client-section" aria-label="${escapeHTML(client.title)} client">
                    <div class="purpose-collection-intro">
                        <div class="purpose-collection-image">
                            <img src="${escapeHTML(coverSource)}" alt="${escapeHTML(client.title)} client cover" loading="${clientIndex < 2 ? "eager" : "lazy"}">
                        </div>
                        <div class="purpose-collection-copy">
                            <p class="purpose-collection-eyebrow">Client ${String(clientIndex + 1).padStart(2, "0")}</p>
                            <h2>${escapeHTML(client.title)}</h2>
                        </div>
                    </div>
                    <div class="project-detail-gallery purpose-collection-gallery" aria-label="${escapeHTML(client.title)} project images">
                        ${gallery.map((source, index) => renderMedia(source, client.title, index)).join("")}
                    </div>
                </section>
            `;
        }).join("");

        const regularMedia = getProjectMedia(project).filter((source) => !source.includes("/fast-space-food/") && !source.includes("/authentic/") && !source.includes("/linguage/") && !source.includes("/oldschool/") && !source.includes("/skate/") && !source.includes("/writing/") && source !== "public/purpose/capa.jpg");
        const regularGallery = regularMedia.length
            ? `<section class="project-detail-gallery purpose-collection-gallery" aria-label="Additional Purpose project material">${regularMedia.map((source, index) => renderMedia(source, title, index)).join("")}</section>`
            : "";

        projectDetail.innerHTML = `
            <a class="project-detail-all-projects" href="../index.html#projects"><span aria-hidden="true">←</span><span>all projects</span></a>
            ${requestedSlug === "purpose" ? purposeContent + regularGallery : requestedSlug === "social-mizo" ? socialMizoContent : `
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
                    ? '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="m16 9 5 6"></path><path d="m21 9-5 6"></path></svg>'
                    : '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4V5Z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M18.5 5.5a9 9 0 0 1 0 13"></path></svg>';
            });
        });
    }

    renderProjectShowcase();
    renderProjectDetail();
});
