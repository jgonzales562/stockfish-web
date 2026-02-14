const body = document.body;
const menuTrigger = document.querySelector('#toggle-main-menu-mobile');
const menuContainer = document.querySelector('#main-menu-mobile');

if (menuTrigger && menuContainer && body) {
    const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
    let restoreFocusElement = null;

    const setMobileMenuState = function(isOpen) {
        const isCurrentlyOpen = menuContainer.classList.contains('open');
        if (isOpen === isCurrentlyOpen) {
            return;
        }

        menuContainer.classList.toggle('open', isOpen);
        menuTrigger.classList.toggle('is-active', isOpen);
        body.classList.toggle('lock-scroll', isOpen);
        menuTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        menuTrigger.setAttribute('aria-label', isOpen ? 'Close mobile menu' : 'Open mobile menu');
        menuContainer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

        if (isOpen) {
            restoreFocusElement = document.activeElement;
            const firstFocusable = menuContainer.querySelector(focusableSelector);
            if (firstFocusable) {
                requestAnimationFrame(function() {
                    firstFocusable.focus();
                });
            }
        } else if (restoreFocusElement && typeof restoreFocusElement.focus === 'function') {
            restoreFocusElement.focus();
            restoreFocusElement = null;
        }
    };

    menuTrigger.addEventListener('click', function() {
        setMobileMenuState(!menuContainer.classList.contains('open'));
    });

    const desktopBreakpoint = window.matchMedia('(min-width: 768px)');
    const handleDesktopBreakpoint = function(event) {
        if (event.matches) {
            setMobileMenuState(false);
        }
    };
    if (desktopBreakpoint.addEventListener) {
        desktopBreakpoint.addEventListener('change', handleDesktopBreakpoint);
    } else {
        desktopBreakpoint.addListener(handleDesktopBreakpoint);
    }

    menuContainer.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            setMobileMenuState(false);
        });
    });

    document.addEventListener('click', function(event) {
        if (!menuContainer.classList.contains('open')) {
            return;
        }

        if (menuContainer.contains(event.target) || menuTrigger.contains(event.target)) {
            return;
        }

        setMobileMenuState(false);
    });

    document.addEventListener('keydown', function(event) {
        if (!menuContainer.classList.contains('open')) {
            return;
        }

        if (event.key === 'Escape') {
            setMobileMenuState(false);
            return;
        }

        if (event.key !== 'Tab') {
            return;
        }

        const focusableElements = menuContainer.querySelectorAll(focusableSelector);
        if (!focusableElements.length) {
            event.preventDefault();
            menuTrigger.focus();
            return;
        }

        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === firstFocusable) {
            event.preventDefault();
            lastFocusable.focus();
        } else if (!event.shiftKey && document.activeElement === lastFocusable) {
            event.preventDefault();
            firstFocusable.focus();
        }
    });
}

function getUserOS() {
    const userAgent = navigator.userAgent.toLowerCase();
    const platform = (navigator.platform || "").toLowerCase();
    const maxTouchPoints = navigator.maxTouchPoints || 0;
    if (platform === "macintel" && maxTouchPoints > 1) return "ios";
    if (userAgent.includes("win")) return "windows";
    if (userAgent.includes("android") || userAgent.includes("raspberry") || userAgent.includes("raspbian")) return "arm";
    if (userAgent.includes("iphone") || userAgent.includes("ipad") || userAgent.includes("ipod")) return "ios";
    if (userAgent.includes("linux")) return "linux";
    if (userAgent.includes("mac")) return "macos";
    return "";
}

document.addEventListener("DOMContentLoaded", function() {
    const downloadCards = document.getElementById("download-cards");
    if (downloadCards) {
        const userOS = getUserOS();
        const recommendedCard = userOS ? downloadCards.querySelector(`#${userOS}-card .card`) : null;
        if (recommendedCard) {
            recommendedCard.classList.replace("border-dark", "border-success");
            const cardColumn = recommendedCard.parentElement;
            if (cardColumn) {
                cardColumn.classList.replace("col-md-6", "col-md-12");
                cardColumn.classList.add("order-first");
            }
            const cardHeader = recommendedCard.querySelector(".card-header");
            if (cardHeader) {
                const badge = document.createElement("span");
                badge.className = "badge badge-success ml-1";
                badge.textContent = "Recommended";
                cardHeader.appendChild(badge);
            }
        }
        // Add event listeners for show more buttons
        downloadCards.querySelectorAll('.show-more').forEach((button, index) => {
            const items = button.previousElementSibling;
            if (!items) return;
            const controlsId = items.id || `remaining-items-${index}`;
            items.id = controlsId;
            button.setAttribute('aria-controls', controlsId);
            button.setAttribute('aria-expanded', 'false');

            button.addEventListener('click', function() {
                items.classList.toggle('hidden');
                const isHidden = items.classList.contains('hidden');
                this.textContent = isHidden ? 'Show more options' : 'Show fewer options';
                this.setAttribute('aria-expanded', isHidden ? 'false' : 'true');
            });
        });
    }
});
