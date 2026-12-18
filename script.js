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
       ELEMENTOS DA PÁGINA DOS PROJETOS
    ========================================= */

    const projectSlots = document.querySelectorAll(".project-slot");

    const projectModal = document.getElementById("projectModal");

    const closeProjectBtn = document.getElementById("closeProjectBtn");

    const projectPageIndex = document.getElementById("projectPageIndex");

    const projectPageCategory = document.getElementById("projectPageCategory");

    const projectPageTitle = document.getElementById("projectPageTitle");

    const projectPageDescription = document.getElementById(
        "projectPageDescription",
    );

    const projectPageMeta = document.getElementById("projectPageMeta");

    const projectPageCover = document.getElementById("projectPageCover");

    const projectPageGallery = document.getElementById("projectPageGallery");

    /* =========================================
       ABRIR PROJETO
    ========================================= */

    function openProjectPage(index) {
        const project = projectsData[index];

        if (!project || !projectModal) return;

        const formattedIndex = String(index + 1).padStart(2, "0");

        const totalProjects = String(projectsData.length).padStart(2, "0");

        projectPageIndex.textContent = `${formattedIndex} / ${totalProjects}`;

        projectPageCategory.textContent = project.category;

        projectPageTitle.textContent = project.title;

        projectPageDescription.textContent = project.description;

        projectPageMeta.innerHTML = `
            <div class="meta-item">
                <span>Cliente</span>
                <strong>${project.client}</strong>
            </div>

            <div class="meta-item">
                <span>Ano</span>
                <strong>${project.year}</strong>
            </div>
        `;

        // Renderiza a capa como vídeo ou imagem, conforme a extensão do arquivo.
        if (projectPageCover) {
            // Interrompe e remove qualquer mídia do projeto aberto anteriormente.
            const previousVideo = projectPageCover.querySelector("video");

            if (previousVideo) {
                previousVideo.pause();
                previousVideo.removeAttribute("src");
                previousVideo.load();
            }

            projectPageCover.innerHTML = "";

            const isVideo = /\.(mp4|webm|ogg)(\?.*)?$/i.test(project.cover);

            if (isVideo) {
                const video = document.createElement("video");

                video.src = project.cover;
                video.autoplay = true;
                video.muted = true;
                video.loop = true;
                video.playsInline = true;
                video.preload = "metadata";
                video.setAttribute(
                    "aria-label",
                    `Vídeo de apresentação do projeto ${project.title}`,
                );

                projectPageCover.appendChild(video);

                // O autoplay pode ser bloqueado pelo navegador; muted + playsinline
                // permitem a reprodução automática na maioria dos navegadores.
                const playPromise = video.play();

                if (playPromise !== undefined) {
                    playPromise.catch((error) => {
                        console.warn(
                            "A reprodução automática do vídeo foi bloqueada:",
                            error,
                        );
                    });
                }
            } else {
                const image = document.createElement("img");

                image.src = project.cover;
                image.alt = `Capa do projeto ${project.title}`;
                image.loading = "eager";

                projectPageCover.appendChild(image);
            }
        }

        projectPageGallery.innerHTML = project.gallery
            .map((imgUrl, idx) => {
                const isLastOdd =
                    project.gallery.length % 2 !== 0 &&
                    idx === project.gallery.length - 1;

                return `
                    <div class="project-gallery-item ${isLastOdd ? "wide" : ""}">
                        <img
                            src="${imgUrl}"
                            alt="${project.title} - Imagem ${idx + 1}"
                            loading="lazy"
                        />
                    </div>
                `;
            })
            .join("");

        projectModal.scrollTop = 0;

        projectModal.classList.add("active");

        projectModal.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";
    }

    /* =========================================
       FECHAR PROJETO
    ========================================= */

    function closeProjectPage() {
        if (!projectModal) return;

        projectModal.classList.remove("active");

        projectModal.setAttribute("aria-hidden", "true");

        // Para o vídeo da capa ao fechar o projeto.
        const activeVideo = projectPageCover?.querySelector("video");

        if (activeVideo) {
            activeVideo.pause();
            activeVideo.removeAttribute("src");
            activeVideo.load();
        }

        document.body.style.overflow = "";
    }

    /* =========================================
       EVENTOS DOS PROJETOS
    ========================================= */

    projectSlots.forEach((slot) => {
        const id = Number(slot.dataset.projectId);

        slot.addEventListener("click", () => {
            openProjectPage(id);
        });

        slot.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();

                openProjectPage(id);
            }
        });
    });

    if (closeProjectBtn) {
        closeProjectBtn.addEventListener("click", closeProjectPage);
    }

    document.addEventListener("keydown", (event) => {
        if (
            event.key === "Escape" &&
            projectModal &&
            projectModal.classList.contains("active")
        ) {
            closeProjectPage();
        }
    });
});
