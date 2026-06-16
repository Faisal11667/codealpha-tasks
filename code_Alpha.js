document.addEventListener("DOMContentLoaded", () => {
    // DOM Element Node Declarations
    const searchInput = document.getElementById("gallery-search-input");
    const filterButtons = document.querySelectorAll(".filter-core-btn");
    const galleryViewport = document.getElementById("main-gallery-viewport");
    const assetCards = document.querySelectorAll(".asset-card");
    const layoutToggler = document.getElementById("layout-toggle-trigger");
    const themeToggler = document.getElementById("theme-switcher-trigger");
    
    // Lightbox Modal Component Nodes
    const lightboxModal = document.getElementById("global-lightbox-modal");
    const lightboxImg = document.getElementById("lightbox-target-image");
    const lightboxCaption = document.getElementById("lightbox-target-caption");
    const lightboxCounter = document.getElementById("image-counter-display");
    const closeBtn = document.getElementById("lightbox-close-btn");
    const prevBtn = document.getElementById("prev-nav-trigger");
    const nextBtn = document.getElementById("next-nav-trigger");

    // Internal State Machine Memory
    let currentFilterState = "all";
    let activeRenderedQueue = [];
    let currentActiveIndex = 0;

    // ==========================================================================
    // 1. ADVANCED SEARCH + FILTER INTELLIGENCE MATRIX ENGINE
    // ==========================================================================
    function processGallerySieve() {
        const searchQueryValue = searchInput.value.toLowerCase().trim();
        activeRenderedQueue = []; // Purge active visible queue pipeline

        assetCards.forEach(card => {
            const cardTitle = card.getAttribute("data-title").toLowerCase();
            const belongsToCategory = card.classList.contains(currentFilterState) || currentFilterState === "all";
            const matchesSearchQuery = cardTitle.includes(searchQueryValue);

            // Boolean condition validation execution
            if (belongsToCategory && matchesSearchQuery) {
                card.classList.add("active-render");
                activeRenderedQueue.push(card);
            } else {
                card.classList.remove("active-render");
            }
        });
    }

    // Category Button Click Register Mapping Loop
    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");
            
            currentFilterState = button.getAttribute("data-filter");
            processGallerySieve();
        });
    });

    // Capture Real-time Typing Event inside Search Input field
    searchInput.addEventListener("input", processGallerySieve);

    // ==========================================================================
    // 2. CHASSIS SYSTEM VIEWPORT LAYOUT FLEX/GRID SWITCHER
    // ==========================================================================
    layoutToggler.addEventListener("click", () => {
        const textNode = layoutToggler.querySelector(".layout-text");
        const iconNode = layoutToggler.querySelector("i");

        if (galleryViewport.classList.contains("grid-layout-mode")) {
            // Shift engine visualization matrix style configuration state to Masonry
            galleryViewport.classList.remove("grid-layout-mode");
            galleryViewport.classList.add("masonry-layout-mode");
            textNode.innerText = "3x3 Grid Mode";
            iconNode.className = "fa-solid fa-grip";
        } else {
            // Fallback transformation shift reset back to structured 3x3 Grid
            galleryViewport.classList.remove("masonry-layout-mode");
            galleryViewport.classList.add("grid-layout-mode");
            textNode.innerText = "Masonry Mode";
            iconNode.className = "fa-solid fa-table-cells-large";
        }
    });

    // ==========================================================================
    // 3. LIGHT/DARK PROFESSIONAL THEME SWITCH CONTROLLER
    // ==========================================================================
    themeToggler.addEventListener("click", () => {
        const currentThemeAttr = document.documentElement.getAttribute("data-theme");
        const themeIcon = themeToggler.querySelector("i");

        if (currentThemeAttr === "dark") {
            document.documentElement.removeAttribute("data-theme");
            themeIcon.className = "fa-solid fa-moon";
        } else {
            document.documentElement.setAttribute("data-theme", "dark");
            themeIcon.className = "fa-solid fa-sun";
        }
    });

    // ==========================================================================
    // 4. ENTERPRISE LIGHTBOX MODAL PORTAL CONTROLLER LOGIC
    // ==========================================================================
    assetCards.forEach(card => {
        card.addEventListener("click", () => {
            currentActiveIndex = activeRenderedQueue.indexOf(card);
            openLightboxPortal(card);
        });
    });

    function openLightboxPortal(cardElement) {
        if (currentActiveIndex === -1) return; // Prevent out-of-bounds anomaly fallback

        const targetImgSrc = cardElement.querySelector("img").getAttribute("src");
        const targetTitleText = cardElement.getAttribute("data-title");

        lightboxImg.setAttribute("src", targetImgSrc);
        lightboxCaption.innerText = targetTitleText;
        
        // Update Live Counter State Badge (Image X of Y)
        lightboxCounter.innerText = `Image ${currentActiveIndex + 1} of ${activeRenderedQueue.length}`;
        
        lightboxModal.style.display = "flex";
        setTimeout(() => { lightboxImg.style.transform = "scale(1)"; }, 20);
    }

    function slideModalQueue(direction) {
        if (activeRenderedQueue.length <= 1) return;

        if (direction === "next") {
            currentActiveIndex++;
            if (currentActiveIndex >= activeRenderedQueue.length) currentActiveIndex = 0;
        } else if (direction === "prev") {
            currentActiveIndex--;
            if (currentActiveIndex < 0) currentActiveIndex = activeRenderedQueue.length - 1;
        }
        openLightboxPortal(activeRenderedQueue[currentActiveIndex]);
    }

    function closeLightboxPortal() {
        lightboxImg.style.transform = "scale(0.95)";
        lightboxModal.style.display = "none";
    }

    // Modal Action Bindings
    nextBtn.addEventListener("click", (e) => { e.stopPropagation(); slideModalQueue("next"); });
    prevBtn.addEventListener("click", (e) => { e.stopPropagation(); slideModalQueue("prev"); });
    closeBtn.addEventListener("click", closeLightboxPortal);
    
    // Close portal when outer shadow overlay boundary wrapper is clicked
    lightboxModal.addEventListener("click", (e) => {
        if (e.target === lightboxModal) closeLightboxPortal();
    });

    // ==========================================================================
    // 5. HARDWARE CORE KEYBOARD BINDING SUPPORT SYSTEM
    // ==========================================================================
    window.addEventListener("keydown", (event) => {
        if (lightboxModal.style.display === "flex") {
            switch (event.code) {
                case "ArrowRight":
                    slideModalQueue("next");
                    break;
                case "ArrowLeft":
                    slideModalQueue("prev");
                    break;
                case "Escape":
                    closeLightboxPortal();
                    break;
            }
        }
    });

    // Self execution boots-up loop trigger
    processGallerySieve();
});