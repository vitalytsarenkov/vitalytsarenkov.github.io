'use strict';

const html = document.documentElement;
const body = document.body;

// Menu

function initMenu() {
    const sidebar = body.querySelector('.sidebar');

    if (!sidebar) return;

    const MENU_TRANSITION = 200;

    const blockTouchMove = (event) => {
        if (!sidebar.contains(event.target) || sidebar.scrollHeight <= sidebar.clientHeight) {
            event.preventDefault();
        }
    };

    const menuOpen = body.querySelector('.menu-open');
    const menuClose = body.querySelector('.menu-close');

    const sidebarStyle = getComputedStyle(sidebar);

    let isMenuOpen = false;

    function updateMenu() {
        if (isMenuOpen) {
            html.classList.add('hide-scroll');
            body.addEventListener('touchmove', blockTouchMove, { passive: false });

            menuOpen.classList.add('hide-menu-open');
            menuClose.classList.add('show-menu-close');
        } else {
            html.classList.remove('hide-scroll');
            body.removeEventListener('touchmove', blockTouchMove);

            menuOpen.classList.remove('hide-menu-open');
            menuClose.classList.remove('show-menu-close');
        }
    }

    function openMenu() {
        body.classList.add('unclickable');
        sidebar.classList.add('show-sidebar');

        sidebar.scrollTop = 0;

        isMenuOpen = true;

        updateMenu();

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                sidebar.classList.add('full-opacity');
            });
        });

        setTimeout(() => {
            body.classList.remove('unclickable');
        }, MENU_TRANSITION);
    }

    function closeMenu() {
        body.classList.add('unclickable');
        sidebar.classList.remove('full-opacity');

        isMenuOpen = false;

        updateMenu();

        setTimeout(() => {
            body.classList.remove('unclickable');
            sidebar.classList.remove('show-sidebar');
        }, MENU_TRANSITION);
    }

    function resetMenu() {
        sidebar.classList.remove('show-sidebar');
        sidebar.classList.remove('full-opacity');

        isMenuOpen = false;

        updateMenu();
    }

    menuOpen.addEventListener('click', openMenu);

    menuClose.addEventListener('click', closeMenu);

    document.addEventListener('keydown', (event) => {
        if (isMenuOpen && event.key === 'Escape') {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (isMenuOpen && sidebarStyle.position !== 'fixed') {
            resetMenu();
        }
    });

    window.addEventListener('pageshow', (event) => {
        if (event.persisted && isMenuOpen) {
            resetMenu();
        }
    });
}

initMenu();

// Mode

function initModeToggle() {
    const modeToggle = body.querySelector('.mode-toggle');

    if (!modeToggle) return;

    const MODE_TRANSITION = 200;

    function setAriaLabel() {
        const ariaLabel =
            currentMode === 'dark' ? modeToggle.getAttribute('data-light') : modeToggle.getAttribute('data-dark');

        if (ariaLabel) {
            modeToggle.setAttribute('aria-label', ariaLabel);
        }
    }

    setAriaLabel();

    modeToggle.addEventListener('click', () => {
        html.classList.add('change-mode');
        body.classList.add('unclickable');

        currentMode = currentMode === 'dark' ? 'light' : 'dark';

        html.setAttribute('data-theme', currentMode);

        setAriaLabel();

        try {
            localStorage.setItem('mode', currentMode);
        } catch (e) {}

        setTimeout(() => {
            html.classList.remove('change-mode');
            body.classList.remove('unclickable');
        }, MODE_TRANSITION);
    });
}

initModeToggle();

// Carousel

function initCarousels() {
    const carousels = body.querySelectorAll('.carousel');

    if (!carousels.length) return;

    function setupCarousel(carousel) {
        const skips = carousel.classList.contains('skip') ? carousel.querySelectorAll('.carousel-content li > *') : [];

        const carouselContent = carousel.querySelector('.carousel-content');

        const left = carousel.querySelector('.left');
        const right = carousel.querySelector('.right');

        const contents = carousel.querySelectorAll('.carousel-content li');
        const positions = carousel.querySelectorAll('.carousel-position li');
        const captions = carousel.querySelectorAll('.carousel-figcaption > li');
        const links = carousel.querySelectorAll('.carousel-link li');

        const amount = contents.length;

        let counter = 0;

        let currentContent = contents[0];
        let currentPosition = positions[0];
        let currentCaption = captions[0];
        let currentLink = links[0];

        function navigate(direction) {
            if (skips.length) {
                skips[counter].removeAttribute('id');
            }

            updateSlide('remove');

            counter = (counter + direction + amount) % amount;

            currentContent = contents[counter];
            currentPosition = positions[counter];
            currentCaption = captions[counter] || captions[0];
            currentLink = links[counter] || links[0];

            if (skips.length) {
                skips[counter].setAttribute('id', 'skip');
            }

            updateSlide('add');
        }

        function updateSlide(action) {
            currentContent.classList[action]('shown');
            currentPosition.classList[action]('shown');
            currentCaption.classList[action]('shown');
            if (currentLink) {
                currentLink.classList[action]('shown');
            }
        }

        left.addEventListener('click', () => {
            navigate(-1);
        });

        right.addEventListener('click', () => {
            navigate(1);
        });

        navigate(0);

        let swipeStart = null;

        carouselContent.addEventListener('pointerdown', (event) => {
            swipeStart = event.clientX;
        });

        carouselContent.addEventListener('pointerup', (event) => {
            if (swipeStart === null) return;

            const swipeEnd = event.clientX;
            const swipeDistance = Math.abs(swipeStart - swipeEnd);

            if (swipeDistance > 30) {
                if (swipeEnd > swipeStart) {
                    navigate(-1);
                } else {
                    navigate(1);
                }
            }

            swipeStart = null;
        });

        carouselContent.addEventListener('pointercancel', () => {
            swipeStart = null;
        });
    }

    carousels.forEach(setupCarousel);
}

initCarousels();

// Modal

function initModal() {
    const modal = body.querySelector('.modal');

    if (!modal) return;

    const MODAL_TRANSITION = 200;

    const blockTouchMove = (event) => event.preventDefault();

    const page = body.querySelector('.page');
    const images = document.images;

    const modalClose = modal.querySelector('.modal-close');
    const zoomOut = modal.querySelector('.zoom-out');
    const zoomIn = modal.querySelector('.zoom-in');
    const modalImageContainer = modal.querySelector('.modal-image-container');
    const loadingDots = modal.querySelector('.loading-dots');
    const modalImage = modal.querySelector('.modal-image');

    let modalWidthBefore = 0;
    let modalHeightBefore = 0;

    let modalScrollLeft = 0;
    let modalScrollTop = 0;

    let openedImage = null;

    let imageWidth = 0;
    let imageHeight = 0;

    // Open modal

    let dots = '';
    let dotCounter = 0;
    let loadingIntervalId = null;

    function loadingModal() {
        if (dotCounter < 3) {
            dots += '.';
            dotCounter++;
        } else {
            dots = '';
            dotCounter = 0;
        }

        loadingDots.textContent = dots;
    }

    function openModal(image, eventType) {
        image.addEventListener(eventType, (event) => {
            if (modal.classList.contains('show-modal')) return;
            if (eventType === 'keydown' && event.key !== 'Enter' && event.key !== ' ') return;

            event.preventDefault();
            openedImage = image;

            const scrollbarWidth = window.innerWidth - html.clientWidth;
            html.style.paddingRight = `${scrollbarWidth}px`;

            html.classList.add('hide-scroll');
            body.classList.add('unclickable');

            body.addEventListener('touchmove', blockTouchMove, { passive: false });

            modal.classList.add('show-modal');
            zoomOut.classList.add('disable-zoom');
            zoomIn.classList.add('disable-zoom');
            modalImage.classList.add('fit-content');

            modalImage.draggable = false;

            modalImage.src = image.src;
            modalImage.alt = image.alt;

            if (modalImage.complete) {
                imageLoaded();
            } else {
                modalImageContainer.classList.add('show-loading');

                loadingIntervalId = setInterval(loadingModal, 250);

                modalImage.addEventListener('load', imageLoaded, { once: true });
            }

            setTimeout(() => {
                body.classList.remove('unclickable');
                page.classList.add('zero-opacity');
            }, MODAL_TRANSITION);
        });
    }

    function imageLoaded() {
        clearInterval(loadingIntervalId);

        modalWidthBefore = modalImageContainer.clientWidth;
        modalHeightBefore = modalImageContainer.clientHeight;

        modalImage.width /= window.devicePixelRatio;
        imageWidth = modalImage.width;
        imageHeight = modalImage.height;

        modalImageContainer.scrollLeft = (imageWidth - modalImageContainer.clientWidth) / 2;
        modalImageContainer.scrollTop = (imageHeight - modalImageContainer.clientHeight) / 2;

        modalScrollLeft = modalImageContainer.scrollLeft;
        modalScrollTop = modalImageContainer.scrollTop;

        if (imageWidth <= window.innerWidth && imageHeight <= window.innerHeight) {
            modalImage.classList.remove('fit-content');
            modalImage.classList.add('fit-size');
        } else if (!isPortrait() || page.classList.contains('zoom-modal-out')) {
            zoomModalOut();
        }

        if (modalImageContainer.classList.contains('show-loading')) {
            modalImageContainer.classList.remove('show-loading');
        }

        updateZoomButtons();

        modalImage.classList.add('full-opacity');

        if (modalImage.classList.contains('fit-size')) {
            modalClose.focus();
        } else {
            modalImageContainer.focus();
        }

        body.removeEventListener('touchmove', blockTouchMove);

        modalObserver.observe(modalImageContainer);
    }

    Array.from(images).forEach((image) => {
        openModal(image, 'click');
        openModal(image, 'keydown');
    });

    // Close modal

    function closeModal() {
        if (body.classList.contains('unclickable')) return;

        body.classList.add('unclickable');
        page.classList.remove('zero-opacity');
        modal.classList.remove('show-modal');

        openedImage.focus({
            preventScroll: true,
        });

        setTimeout(() => {
            clearModal();
            body.classList.remove('unclickable');
        }, MODAL_TRANSITION);
    }

    function clearModal() {
        lastWindowWidth = window.innerWidth;
        lastWindowHeight = window.innerHeight;

        html.classList.remove('hide-scroll');
        html.style.paddingRight = '';

        body.removeEventListener('touchmove', blockTouchMove);

        clearInterval(loadingIntervalId);
        dots = '';
        dotCounter = 0;
        loadingIntervalId = null;
        loadingDots.textContent = '';

        modalImageContainer.classList.remove('show-loading');

        modalObserver.disconnect();

        cancelAnimationFrame(rafId);

        clearTimeout(scrollTimeout);
        modalImageContainer.removeEventListener('scroll', trackNativeScroll);

        modalWidthBefore = 0;
        modalHeightBefore = 0;

        modalScrollLeft = 0;
        modalScrollTop = 0;

        modalImage.removeEventListener('load', imageLoaded);
        modalImage.classList.remove('fit-size');
        modalImage.classList.remove('fit-width');
        modalImage.classList.remove('fit-height');
        modalImage.classList.remove('fit-content');
        modalImage.classList.remove('grabbing');
        modalImage.classList.remove('full-opacity');
        modalImage.src = '';
        modalImage.removeAttribute('alt');
        modalImage.removeAttribute('width');

        openedImage = null;

        imageWidth = 0;
        imageHeight = 0;

        swipeStartX = null;
        swipeStartY = null;

        mouseStartX = 0;
        mouseStartY = 0;

        lastMouseClickTime = 0;

        clearTimeout(tapTimeoutId);
        tapCounter = 0;
        tapTimeoutId = null;
    }

    modalClose.addEventListener('click', closeModal);

    document.addEventListener('keydown', (event) => {
        if (
            event.key === 'Escape' &&
            modal.classList.contains('show-modal') &&
            !body.classList.contains('unclickable')
        ) {
            closeModal();
        }
    });

    let swipeStartX = null;
    let swipeStartY = null;

    modalImageContainer.addEventListener(
        'touchstart',
        (event) => {
            if (modalImage.classList.contains('fit-content')) return;
            if (event.touches.length !== 1) return;

            swipeStartX = event.touches[0].clientX;
            swipeStartY = event.touches[0].clientY;
        },
        { passive: true },
    );

    modalImageContainer.addEventListener(
        'touchmove',
        (event) => {
            if (event.touches.length > 1) {
                swipeStartX = null;
                swipeStartY = null;
            }
        },
        { passive: true },
    );

    modalImageContainer.addEventListener(
        'touchend',
        (event) => {
            if (swipeStartX === null || swipeStartY === null) return;

            const swipeEndX = event.changedTouches[0].clientX;
            const swipeEndY = event.changedTouches[0].clientY;

            const distanceX = Math.abs(swipeStartX - swipeEndX);
            const distanceY = swipeStartY - swipeEndY;

            if (distanceY > distanceX && distanceY > 50) {
                closeModal();
            }

            swipeStartX = null;
            swipeStartY = null;
        },
        { passive: true },
    );

    // Pan modal

    let isPanning = false;

    let panStartX = 0;
    let panStartY = 0;

    function panStart(event) {
        if (!modalImage.classList.contains('fit-content')) return;
        if ((event.pointerType !== 'mouse' && event.pointerType !== 'pen') || event.button !== 0) return;

        event.preventDefault();

        isPanning = true;

        panStartX = modalImageContainer.scrollLeft + event.clientX;
        panStartY = modalImageContainer.scrollTop + event.clientY;

        window.addEventListener('pointermove', panMove);
        window.addEventListener('pointerup', panEnd);
        window.addEventListener('pointercancel', panEnd);
    }

    function panMove(event) {
        if (!isPanning) return;

        modalImage.classList.add('grabbing');

        modalImageContainer.scrollTo(panStartX - event.clientX, panStartY - event.clientY);
    }

    function panEnd() {
        isPanning = false;

        modalImage.classList.remove('grabbing');

        window.removeEventListener('pointermove', panMove);
        window.removeEventListener('pointerup', panEnd);
        window.removeEventListener('pointercancel', panEnd);

        getModalScroll();
    }

    modalImage.addEventListener('pointerdown', panStart);

    // Zoom modal

    function zoomModalOut() {
        getModalScroll();

        modalImage.classList.remove('fit-content');

        updateFitContain();

        updateZoomButtons();

        if (isPortrait()) {
            zoomIn.focus();
        } else {
            modalImageContainer.focus();
        }

        modalImageContainer.scrollTo(0, 0);
    }

    function zoomModalIn() {
        clearTimeout(scrollTimeout);
        modalImageContainer.removeEventListener('scroll', trackNativeScroll);

        modalImage.classList.remove('fit-width', 'fit-height');
        modalImage.classList.add('fit-content');

        modalImageContainer.scrollTo({
            left: modalScrollLeft,
            top: modalScrollTop,
            behavior: 'auto',
        });

        updateZoomButtons();

        modalImageContainer.focus();
    }

    function toggleModalZoom() {
        if (modalImage.classList.contains('fit-content')) {
            zoomModalOut();
        } else {
            zoomModalIn();
        }
    }

    function updateZoomButtons() {
        if (modalImage.classList.contains('fit-size')) {
            zoomOut.classList.add('disable-zoom');
            zoomIn.classList.add('disable-zoom');

            zoomOut.disabled = true;
            zoomIn.disabled = true;
        } else if (modalImage.classList.contains('fit-content')) {
            zoomOut.classList.remove('disable-zoom');
            zoomIn.classList.add('disable-zoom');

            zoomOut.disabled = false;
            zoomIn.disabled = true;
        } else {
            zoomOut.classList.add('disable-zoom');
            zoomIn.classList.remove('disable-zoom');

            zoomOut.disabled = true;
            zoomIn.disabled = false;
        }
    }

    zoomOut.addEventListener('click', () => {
        zoomModalOut();
    });

    zoomIn.addEventListener('click', () => {
        zoomModalIn();
    });

    document.addEventListener('keydown', (event) => {
        if (modalImage.classList.contains('fit-size')) return;
        if (!modal.classList.contains('show-modal')) return;
        if (body.classList.contains('unclickable')) return;

        if (event.key === ' ' && document.activeElement === modalImageContainer) {
            event.preventDefault();
        }

        if (!isPortrait()) {
            if (document.activeElement === modalImageContainer) {
                if (event.key === 'Enter' || event.key === ' ') {
                    toggleModalZoom();
                    return;
                }
            }
        } else {
            if (event.key === '-') {
                zoomModalOut();
            }
            if (event.key === '=') {
                zoomModalIn();
            }
        }
    });

    function zoomToPoint(event) {
        if (modalImage.classList.contains('fit-size')) return;

        if (!modalImage.classList.contains('fit-content')) {
            const imageRect = modalImage.getBoundingClientRect();
            const containerRect = modalImageContainer.getBoundingClientRect();

            const scale = imageWidth / imageRect.width;

            const clickX = event.clientX - imageRect.left;
            const clickY = event.clientY - imageRect.top;

            modalScrollLeft = clickX * scale - containerRect.width / 2;
            modalScrollTop = clickY * scale - containerRect.height / 2;
        }
        toggleModalZoom();
    }

    let mouseStartX = 0;
    let mouseStartY = 0;

    modalImage.addEventListener('pointerdown', (event) => {
        if (event.pointerType === 'touch') return;

        mouseStartX = event.clientX;
        mouseStartY = event.clientY;
    });

    let lastMouseClickTime = 0;

    modalImage.addEventListener('click', (event) => {
        if (event.pointerType === 'touch') return;

        if (event.clientX !== mouseStartX || event.clientY !== mouseStartY) return;

        if (event.timeStamp - lastMouseClickTime < 300) {
            lastMouseClickTime = event.timeStamp;
            return;
        }

        lastMouseClickTime = event.timeStamp;
        zoomToPoint(event);
    });

    let tapCounter = 0;
    let tapTimeoutId = null;

    modalImage.addEventListener('pointerup', (event) => {
        if (event.pointerType !== 'touch') return;

        tapCounter++;

        if (tapCounter === 1) {
            clearTimeout(tapTimeoutId);
            tapTimeoutId = setTimeout(() => (tapCounter = 0), 300);
        } else if (tapCounter === 2) {
            clearTimeout(tapTimeoutId);
            tapCounter = 0;
            zoomToPoint(event);
        }
    });

    // Rotate modal

    function updateModalScroll() {
        const modalWidthAfter = modalImageContainer.clientWidth;
        const modalHeightAfter = modalImageContainer.clientHeight;

        const maxScrollLeft = imageWidth - modalWidthAfter;
        const maxScrollTop = imageHeight - modalHeightAfter;

        const centerX = imageWidth > modalWidthBefore ? modalScrollLeft + modalWidthBefore / 2 : imageWidth / 2;
        const centerY = imageHeight > modalHeightBefore ? modalScrollTop + modalHeightBefore / 2 : imageHeight / 2;

        const percentX = centerX / imageWidth;
        const percentY = centerY / imageHeight;

        const targetLeft = imageWidth * percentX - modalWidthAfter / 2;
        const targetTop = imageHeight * percentY - modalHeightAfter / 2;

        modalScrollLeft = Math.round(Math.max(0, Math.min(targetLeft, maxScrollLeft)));
        modalScrollTop = Math.round(Math.max(0, Math.min(targetTop, maxScrollTop)));

        modalImageContainer.scrollTo({
            left: modalScrollLeft,
            top: modalScrollTop,
            behavior: 'auto',
        });

        modalWidthBefore = modalWidthAfter;
        modalHeightBefore = modalHeightAfter;
    }

    let lastWindowWidth = window.innerWidth;
    let lastWindowHeight = window.innerHeight;

    let rafId = null;

    const modalObserver = new ResizeObserver(() => {
        if (!modal.classList.contains('show-modal')) return;

        const currentWindowWidth = window.innerWidth;
        const currentWindowHeight = window.innerHeight;

        if (currentWindowWidth === lastWindowWidth && currentWindowHeight === lastWindowHeight) return;

        cancelAnimationFrame(rafId);

        rafId = requestAnimationFrame(() => {
            lastWindowWidth = currentWindowWidth;
            lastWindowHeight = currentWindowHeight;

            modalImage.classList.remove('fit-size', 'fit-width', 'fit-height');

            if (imageWidth <= currentWindowWidth && imageHeight <= currentWindowHeight) {
                modalImage.classList.remove('fit-content');
                modalImage.classList.add('fit-size');
                updateZoomButtons();
            } else if (!modalImage.classList.contains('fit-content')) {
                updateFitContain();
            }

            requestAnimationFrame(() => {
                updateModalScroll();
            });
        });
    });

    let scrollTimeout = null;

    function trackNativeScroll() {
        if (!modalImage.classList.contains('fit-content')) return;

        getModalScroll();

        clearTimeout(scrollTimeout);

        scrollTimeout = setTimeout(() => {
            modalImageContainer.removeEventListener('scroll', trackNativeScroll);
        }, 100);
    }

    modalImage.addEventListener(
        'touchend',
        () => {
            if (!modalImage.classList.contains('fit-content')) return;

            getModalScroll();

            clearTimeout(scrollTimeout);

            modalImageContainer.addEventListener('scroll', trackNativeScroll, { passive: true });

            scrollTimeout = setTimeout(() => {
                modalImageContainer.removeEventListener('scroll', trackNativeScroll);
            }, 100);
        },
        { passive: true },
    );

    // Focus modal

    document.addEventListener('keydown', (event) => {
        if (event.key !== 'Tab' || !modal.classList.contains('show-modal')) return;

        const isFitContent = modalImage.classList.contains('fit-content');
        const isFitSize = modalImage.classList.contains('fit-size');

        const firstElement = modalClose;
        let lastElement = modalImageContainer;

        if (isFitSize) {
            lastElement = modalClose;
        } else if (isPortrait() && !isFitContent) {
            lastElement = zoomIn;
        }

        const activeElement = document.activeElement;

        if (
            isFitSize ||
            (activeElement !== modalClose &&
                activeElement !== zoomOut &&
                activeElement !== zoomIn &&
                activeElement !== lastElement)
        ) {
            event.preventDefault();
            firstElement.focus();
            return;
        }

        if (event.shiftKey) {
            if (activeElement === firstElement) {
                event.preventDefault();
                lastElement.focus();
            }
        } else {
            if (activeElement === lastElement) {
                event.preventDefault();
                firstElement.focus();
            }
        }
    });

    // Modal helpers

    function isPortrait() {
        return window.innerWidth / window.innerHeight <= 1;
    }

    function getModalScroll() {
        modalScrollLeft = modalImageContainer.scrollLeft;
        modalScrollTop = modalImageContainer.scrollTop;
    }

    function updateFitContain() {
        const imageProportion = imageWidth / imageHeight;
        const windowProportion = window.innerWidth / window.innerHeight;

        if (imageProportion > windowProportion) {
            modalImage.classList.add('fit-width');
        } else {
            modalImage.classList.add('fit-height');
        }
    }
}

initModal();

// Page transition

function initPageTransition() {
    const main = body.querySelector('.main');

    if (main) {
        requestAnimationFrame(() => {
            main.classList.remove('zero-opacity');
        });
    }

    window.addEventListener('pageshow', (event) => {
        if (event.persisted && document.activeElement && document.activeElement !== body) {
            document.activeElement.blur();
        }
    });
}

initPageTransition();

// Srcset reload on orientation change

function initAdaptiveImages() {
    const adaptiveImages = body.querySelectorAll('img[srcset]');

    if (!adaptiveImages.length) return;

    const adaptiveImagesObserver = new ResizeObserver((entries) => {
        for (let entry of entries) {
            const img = entry.target;
            const realWidth = entry.contentRect.width;

            if (realWidth <= 0) continue;

            requestAnimationFrame(() => {
                img.setAttribute('sizes', Math.round(realWidth) + 'px');

                const currentSrcset = img.getAttribute('srcset');
                img.setAttribute('srcset', currentSrcset);
            });
        }
    });

    adaptiveImages.forEach((img) => adaptiveImagesObserver.observe(img));
}

initAdaptiveImages();

// Iframes lazy-loading

function initLazyIframes() {
    const iframes = body.querySelectorAll('iframe[data-src]');

    if (!iframes.length) return;

    const handleIntersect = (entries, observer) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const iframe = entry.target;
                iframe.src = iframe.dataset.src;
                observer.unobserve(iframe);
            }
        });
    };

    const iframeObserver = new IntersectionObserver(handleIntersect, {
        root: null,
        rootMargin: '0px',
        threshold: 0,
    });

    iframes.forEach((iframe) => iframeObserver.observe(iframe));
}

initLazyIframes();

// Iframe background sound

function initIframeBackgroundSound() {
    const soundIframes = body.querySelectorAll('iframe[data-background-sound]');

    if (!soundIframes.length) return;

    const allIframes = body.querySelectorAll('iframe');
    const FADE_DURATION = 750;
    const frameStates = new WeakMap();

    function fadeSound(iframe, isMuted, immediate = false) {
        const sound = iframe.contentWindow?.createjs?.Sound;

        if (!sound) return;

        let state = frameStates.get(iframe);

        if (!state) {
            state = { targetMuted: false, rafId: null };
            frameStates.set(iframe, state);
        }

        if (state.targetMuted === isMuted && !state.rafId) return;

        state.targetMuted = isMuted;

        if (state.rafId) {
            cancelAnimationFrame(state.rafId);
            state.rafId = null;
        }

        const targetVolume = isMuted ? 0 : 1;

        if (immediate) {
            sound.volume = targetVolume;
            sound.muted = isMuted;
            return;
        }

        const startVolume = sound.muted ? 0 : sound.volume;

        if (startVolume === targetVolume) {
            sound.muted = isMuted;
            return;
        }

        if (!isMuted) {
            sound.muted = false;
        }

        const startTime = performance.now();

        function step(now) {
            const progress = Math.min((now - startTime) / FADE_DURATION, 1);

            sound.volume = startVolume + (targetVolume - startVolume) * progress;

            if (progress < 1) {
                state.rafId = requestAnimationFrame(step);
            } else {
                sound.volume = targetVolume;
                sound.muted = isMuted;
                state.rafId = null;
            }
        }

        state.rafId = requestAnimationFrame(step);
    }

    const muteAll = (immediate = false) => {
        soundIframes.forEach((iframe) => fadeSound(iframe, true, immediate));
    };

    function bindFrameEvents(iframe) {
        const frameWindow = iframe.contentWindow;

        if (!frameWindow) return;

        const isSoundIframe = iframe.hasAttribute('data-background-sound');

        const onInteract = () => {
            if (isSoundIframe) {
                soundIframes.forEach((otherIframe) => {
                    fadeSound(otherIframe, otherIframe !== iframe, false);
                });
            } else {
                muteAll(false);
            }
        };

        try {
            frameWindow.addEventListener('mousedown', onInteract);
            frameWindow.addEventListener('touchstart', onInteract, { passive: true });
        } catch (e) {}
    }

    allIframes.forEach((iframe) => {
        bindFrameEvents(iframe);
        iframe.addEventListener('load', () => bindFrameEvents(iframe));
    });

    document.addEventListener('mousedown', () => muteAll(false));
    document.addEventListener('touchstart', () => muteAll(false), { passive: true });
    document.addEventListener('focusin', () => muteAll(false));
    document.addEventListener('play', () => muteAll(false), true);

    document.addEventListener('visibilitychange', () => {
        if (document.hidden) muteAll(true);
    });
}

initIframeBackgroundSound();

// Accessibility navigation

function initSkipNavigation() {
    const skipNavigation = body.querySelector('.skip-navigation');

    if (!skipNavigation) return;

    skipNavigation.addEventListener('click', () => {
        document.getElementById('skip').focus();
    });
}

initSkipNavigation();

// Back links

function initBackLinks() {
    const backLinks = body.querySelectorAll('.back-link a');
    const learnMoreLinks = body.querySelectorAll('.learn-more-link a');

    if (!backLinks.length && !learnMoreLinks.length) return;

    if (backLinks.length && document.referrer) {
        const referrerUrl = new URL(document.referrer);

        backLinks.forEach((link) => {
            link.addEventListener('click', (event) => {
                if (
                    event.defaultPrevented ||
                    event.button !== 0 ||
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey
                ) {
                    return;
                }

                const targetUrl = new URL(link.href);

                if (referrerUrl.origin === targetUrl.origin && referrerUrl.pathname === targetUrl.pathname) {
                    event.preventDefault();

                    if (link.matches(':focus-visible')) {
                        sessionStorage.setItem('returnFocusPath', window.location.pathname);
                    }

                    history.back();
                }
            });
        });
    }

    if (learnMoreLinks.length) {
        window.addEventListener('pageshow', () => {
            const returnFocusPath = sessionStorage.getItem('returnFocusPath');

            if (!returnFocusPath) return;

            sessionStorage.removeItem('returnFocusPath');

            const linkToFocus = Array.from(learnMoreLinks).find(
                (link) => new URL(link.href).pathname === returnFocusPath,
            );

            if (linkToFocus) {
                linkToFocus.focus({ preventScroll: true });
            }
        });
    }
}

initBackLinks();

// Top scroll button

function initScrollTopButton() {
    const topScrollButton = body.querySelector('.top-scroll-button');

    if (!topScrollButton) return;

    function checkScroll() {
        const hasScroll = html.scrollHeight > window.innerHeight;
        body.classList.toggle('has-scroll', hasScroll);
    }

    checkScroll();
    window.addEventListener('resize', checkScroll);

    const logo = body.querySelector('.logo');

    topScrollButton.addEventListener('click', (event) => {
        window.scrollTo(0, 0);

        logo.focus({
            preventScroll: true,
        });

        if (event.detail > 0) {
            logo.blur();
        }
    });
}

initScrollTopButton();
