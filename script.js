// ==============================
// ABOUT PHOTOS INTERACTIONS
// ==============================

const aboutPhotos = document.querySelectorAll(".photo-placeholder");

aboutPhotos.forEach(function (photo) {

    let photoClickCount = 0;

    photo.addEventListener("click", function () {

        photoClickCount++;

        if (photoClickCount === 1) {
            photo.classList.add("enlarged");
        }

        else if (photoClickCount === 2) {
            photo.classList.remove("enlarged");
            photo.classList.add("tilted");
        }

        else {
            photo.classList.remove("enlarged", "tilted");
            photoClickCount = 0;
        }

    });

});

// Start at the top when the website is refreshed

if ("scrollRestoration" in history) {
    history.scrollRestoration = "manual";
}

if (!window.location.hash) {
    window.addEventListener("load", function () {
        window.scrollTo(0, 0);
    });
}

// ==============================
// COMMUNICATIONS LAB
// ==============================

const labCards = document.querySelectorAll(".lab-card");

labCards.forEach(function (card) {
    card.addEventListener("click", function () {

        if (card.classList.contains("show-description")) {
            card.classList.remove("show-description");
        } else {
            card.classList.add("show-description");
        }

    });
});


// ==============================
// PROJECT CAROUSEL
// ==============================

const projectCards = document.querySelectorAll(".project-card");
const projectCarousel = document.querySelector(".project-carousel");
const projectGallery = document.querySelector(".project-gallery");

let currentProject = 0;
let carouselTimeout;


// Position the selected project in the center,
// show neighboring projects on the sides,
// and hide the remaining projects.

function showProject(index) {

    // Disable hover effects while the cards are moving
    projectGallery.classList.add("moving");

    projectCards.forEach(function (card, i) {

        card.classList.remove("active", "left", "right", "hidden", "show-description");

        let position = (i - index + projectCards.length) % projectCards.length;

        if (position === 0) {
            card.classList.add("active");
        } else if (position === 1) {
            card.classList.add("right");
        } else if (position === projectCards.length - 1) {
            card.classList.add("left");
        } else {
            card.classList.add("hidden");
        }

    });

    // Re-enable hover effects after the animation finishes
    clearTimeout(carouselTimeout);

    carouselTimeout = setTimeout(function () {
        projectGallery.classList.remove("moving");
    }, 750);

}


// ==============================
// PROJECT CARD CLICK INTERACTIONS
// ==============================

const mobileProjectView = window.matchMedia("(max-width: 768px) and (hover: none)");

projectCards.forEach(function (card) {

    card.addEventListener("click", function (event) {

        const clickedIndex = Array.from(projectCards).indexOf(card);

        // DESKTOP: Side cards move to the center first
        if (!mobileProjectView.matches) {

            if (card.classList.contains("left") || card.classList.contains("right")) {
                event.preventDefault();
                currentProject = clickedIndex;
                showProject(currentProject);
            }

            return;
        }

        // MOBILE: First tap reveals the description
        if (!card.classList.contains("show-description")) {

            event.preventDefault();

            if (!card.classList.contains("active")) {
                currentProject = clickedIndex;
                showProject(currentProject);
            } else {
                projectCards.forEach(function (otherCard) {
                    otherCard.classList.remove("show-description");
                });
            }

            card.classList.add("show-description");
        }

        // Second tap opens the project normally

    });

});


// ==============================
// SWIPE NAVIGATION
// ==============================

let startX = null;
let suppressClick = false;

projectCarousel.addEventListener("pointerdown", function (event) {

    if (event.pointerType === "mouse" && event.button !== 0) {
        return;
    }

    startX = event.clientX;

});


projectCarousel.addEventListener("pointerup", function (event) {

    if (startX === null) {
        return;
    }

    const difference = event.clientX - startX;

    startX = null;

    if (Math.abs(difference) > 50) {

        if (difference < 0) {
            currentProject = (currentProject + 1) % projectCards.length;
        } else {
            currentProject = (currentProject - 1 + projectCards.length) % projectCards.length;
        }

        showProject(currentProject);

        suppressClick = true;

        setTimeout(function () {
            suppressClick = false;
        }, 400);

    }

});


projectCarousel.addEventListener("pointercancel", function () {
    startX = null;
});


// Prevent accidental clicks after swiping

projectCarousel.addEventListener("click", function (event) {

    if (suppressClick) {
        event.preventDefault();
        event.stopPropagation();
        suppressClick = false;
    }

}, true);


// SHOW FIRST PROJECT

showProject(currentProject);



// ==============================
// SCROLL REVEAL ANIMATIONS
// ==============================

const revealSections = document.querySelectorAll(
    "#about, #lab, #projects, #contact"
);

revealSections.forEach(function (section) {
    section.classList.add("scroll-reveal");
});

const revealObserver = new IntersectionObserver(
    function (entries) {

        entries.forEach(function (entry) {

            if (entry.isIntersecting) {
                entry.target.classList.add("revealed");
            } else {
                entry.target.classList.remove("revealed");
            }

        });

    },
    {
        threshold: 0
    }
);

revealSections.forEach(function (section) {
    revealObserver.observe(section);
});


// ==============================
// KEEP NAVIGATION STABLE
// ==============================

const navigationLinks = document.querySelectorAll(".nav-links a");

let navigationTimeout;

function finishNavigation() {
    document.body.classList.remove("nav-navigation");
    clearTimeout(navigationTimeout);
}

navigationLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        document.body.classList.add("nav-navigation");

        clearTimeout(navigationTimeout);

        // Fallback in case scrollend is not supported
        navigationTimeout = setTimeout(finishNavigation, 2000);

        // Remove the stable-navigation mode when scrolling finishes
        window.addEventListener("scrollend", finishNavigation, {
            once: true
        });

    });

});

// ==============================
// CONTACT POSTCARD INTERACTION
// ==============================

const postcard = document.querySelector(".postcard");

postcard.addEventListener("click", function () {
    postcard.classList.toggle("postcard-enlarged");
});