
// ==============================
// ABOUT PHOTO
// ==============================

const personalPhoto = document.querySelector(".photo-placeholder");

personalPhoto.addEventListener("click", function () {
    personalPhoto.classList.toggle("tilted");
});

// ==============================
// COMMUNICATIONS LAB
// ==============================

const labCards = document.querySelectorAll(".lab-card");

labCards.forEach(function (card) {

    card.addEventListener("click", function () {

        card.classList.toggle("show-description");

    });

});

// ==============================
// PROJECT CAROUSEL
// ==============================

const projectCards = document.querySelectorAll(".project-card");
const projectCarousel = document.querySelector(".project-carousel");

let currentProject = 0;


// Display the selected project

function showProject(index) {

    projectCards.forEach(function (card, i) {

        card.classList.remove("active", "left", "right", "hidden");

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

}

// ==============================
// CLICK SIDE PROJECTS TO SELECT
// ==============================

projectCarousel.addEventListener("click", function (event) {

    const clickedCard = event.target.closest(".project-card");

    if (!clickedCard) {
        return;
    }

    if (
        clickedCard.classList.contains("left") ||
        clickedCard.classList.contains("right")
    ) {

        event.preventDefault();

        currentProject = Array.from(projectCards).indexOf(clickedCard);

        showProject(currentProject);

    }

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
    "#lab, #projects, #contact"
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
        threshold: 0.15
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
