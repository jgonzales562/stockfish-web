const body = document.querySelector('body')
const menuTrigger = document.querySelector('#toggle-main-menu-mobile');
const menuContainer = document.querySelector('#main-menu-mobile');

if (menuTrigger && menuContainer && body) {
    const setMobileMenuState = function(isOpen) {
        menuContainer.classList.toggle('open', isOpen);
        menuTrigger.classList.toggle('is-active', isOpen);
        body.classList.toggle('lock-scroll', isOpen);
        menuTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
        menuTrigger.setAttribute('aria-label', isOpen ? 'Close mobile menu' : 'Open mobile menu');
        menuContainer.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
    };

    menuTrigger.addEventListener('click', function() {
        setMobileMenuState(!menuContainer.classList.contains('open'));
    });

    menuContainer.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            setMobileMenuState(false);
        });
    });

    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            setMobileMenuState(false);
        }
    });
}

function getUserOS() {
    const userAgent = navigator.userAgent.toLowerCase();
    if (userAgent.includes("win")) return "windows";
    if (userAgent.includes("android") || userAgent.includes("raspberry") || userAgent.includes("raspbian")) return "arm";
    if (userAgent.includes("linux")) return "linux";
    if (userAgent.includes("iphone") || userAgent.includes("ipad") || userAgent.includes("ipod")) return "ios";
    if (userAgent.includes("mac")) return "macos";
    return "";
}

document.addEventListener("DOMContentLoaded", function() {
    const downloadCards = document.getElementById("download-cards");
    if (downloadCards) {
        const userOS = getUserOS();
        const recommendedCard = document.querySelector(`#${userOS}-card .card`);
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
        document.querySelectorAll('.show-more').forEach((button, index) => {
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
