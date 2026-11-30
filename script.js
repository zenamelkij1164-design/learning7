/*jslint browser: true, for: true */
/*global window, document */

(function () {
    "use strict";

    var track,
        prevButton,
        nextButton,
        pagerText,
        dotsContainer,
        slides,
        currentPage = 0,
        slidesPerView = 3,
        totalPages = 1;

    function getSlidesPerView() {
        return window.innerWidth <= 600 ? 1 : 3;
    }

    function getTotalPages() {
        return Math.ceil(slides.length / slidesPerView);
    }

    function updateTrack() {
        track.style.transform = "translateX(-" + (currentPage * 100) + "%)";
    }

    function updateArrows() {
        prevButton.disabled = currentPage === 0;
        nextButton.disabled = currentPage >= totalPages - 1;
    }

    function buildDots() {
        var i,
            dot;

        dotsContainer.innerHTML = "";

        for (i = 0; i < totalPages; i += 1) {
            dot = document.createElement("button");
            dot.type = "button";
            dot.className = "dot";
            dot.setAttribute("data-page", i);
            dot.setAttribute("aria-label", "Страница " + (i + 1));
            dotsContainer.appendChild(dot);
        }
    }

    function updatePager() {
        var i,
            dot;

        pagerText.textContent = "Страница " + (currentPage + 1) + " из " + totalPages;

        for (i = 0; i < dotsContainer.children.length; i += 1) {
            dot = dotsContainer.children[i];

            if (i === currentPage) {
                dot.className = "dot active";
            } else {
                dot.className = "dot";
            }
        }
    }

    function render() {
        updateTrack();
        updateArrows();
        updatePager();
    }

    function recalc() {
        var newSlidesPerView = getSlidesPerView();

        if (newSlidesPerView !== slidesPerView) {
            slidesPerView = newSlidesPerView;
            totalPages = getTotalPages();

            if (currentPage >= totalPages) {
                currentPage = totalPages - 1;
            }

            if (currentPage < 0) {
                currentPage = 0;
            }

            buildDots();
        }

        render();
    }

    function init() {
        track = document.getElementById("track");
        prevButton = document.getElementById("prev");
        nextButton = document.getElementById("next");
        pagerText = document.getElementById("pager-text");
        dotsContainer = document.getElementById("dots");

        if (!track || !prevButton || !nextButton || !pagerText || !dotsContainer) {
            return;
        }

        slides = track.getElementsByClassName("slide");

        if (slides.length === 0) {
            return;
        }

        slidesPerView = getSlidesPerView();
        totalPages = getTotalPages();

        buildDots();
        render();

        prevButton.addEventListener("click", function () {
            if (currentPage > 0) {
                currentPage = currentPage - 1;
                render();
            }
        });

        nextButton.addEventListener("click", function () {
            if (currentPage < totalPages - 1) {
                currentPage = currentPage + 1;
                render();
            }
        });

        dotsContainer.addEventListener("click", function (event) {
            var target = event.target;

            if (target.className.indexOf("dot") !== -1 && target.getAttribute("data-page") !== null) {
                currentPage = parseInt(target.getAttribute("data-page"), 10);
                render();
            }
        });

        window.addEventListener("resize", recalc);
    }

    window.addEventListener("DOMContentLoaded", init);
}());
