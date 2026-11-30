/*jslint browser: true, devel: true */
/*global window, document */

(function () {
    "use strict";

    var gallery,
        viewport,
        track,
        prevButton,
        nextButton,
        pager,
        status,
        items,
        page = 0,
        pageCount = 0,
        visible = 3;

    function getVisibleCount() {
        if (window.matchMedia("(max-width: 640px)").matches) {
            return 1;
        }
        return 3;
    }

    function getGap() {
        var gap = window.getComputedStyle(track).gap;
        var value = parseFloat(gap);

        if (isNaN(value)) {
            return 0;
        }
        return value;
    }

    function renderPager() {
        var i,
            button;

        pager.textContent = "";

        for (i = 0; i < pageCount; i += 1) {
            button = document.createElement("button");
            button.type = "button";
            button.className = "gallery__dot";
            button.setAttribute("data-page", String(i));
            button.setAttribute("aria-label", "Перейти на страницу " + (i + 1));
            pager.appendChild(button);
        }
    }

    function updatePagerState() {
        var dots = pager.querySelectorAll(".gallery__dot"),
            i;

        for (i = 0; i < dots.length; i += 1) {
            if (i === page) {
                dots[i].classList.add("is-active");
                dots[i].setAttribute("aria-current", "true");
            } else {
                dots[i].classList.remove("is-active");
                dots[i].removeAttribute("aria-current");
            }
        }

        status.textContent = "Страница " + (page + 1) + " из " + pageCount;
        prevButton.disabled = (page === 0);
        nextButton.disabled = (page === pageCount - 1);
    }

    function render() {
        var itemWidth,
            gap,
            step,
            shift;

        gallery.style.setProperty("--visible", String(visible));
        itemWidth = items[0].getBoundingClientRect().width;
        gap = getGap();
        step = visible * (itemWidth + gap);
        shift = page * step;

        track.style.transform = "translateX(" + (-shift) + "px)";
        updatePagerState();
    }

    function goTo(nextPage) {
        if (nextPage < 0) {
            nextPage = 0;
        }
        if (nextPage > pageCount - 1) {
            nextPage = pageCount - 1;
        }
        if (nextPage !== page) {
            page = nextPage;
            render();
        }
    }

    function handlePrevClick() {
        goTo(page - 1);
    }

    function handleNextClick() {
        goTo(page + 1);
    }

    function handlePagerClick(event) {
        var target = event.target;

        while (target && target !== pager) {
            if (target.classList && target.classList.contains("gallery__dot")) {
                goTo(parseInt(target.getAttribute("data-page"), 10));
                return;
            }
            target = target.parentNode;
        }
    }

    function handleResize() {
        var newVisible = getVisibleCount();
        var newPageCount = Math.ceil(items.length / newVisible);

        visible = newVisible;
        pageCount = newPageCount;

        if (page > pageCount - 1) {
            page = pageCount - 1;
        }

        renderPager();
        render();
    }

    function init() {
        gallery = document.getElementById("gallery");
        viewport = document.getElementById("galleryViewport");
        track = document.getElementById("galleryTrack");
        prevButton = document.getElementById("prevButton");
        nextButton = document.getElementById("nextButton");
        pager = document.getElementById("pager");
        status = document.getElementById("status");

        if (!gallery || !viewport || !track || !prevButton || !nextButton ||
                !pager || !status) {
            return;
        }

        items = track.children;

        if (items.length === 0) {
            return;
        }

        visible = getVisibleCount();
        pageCount = Math.ceil(items.length / visible);
        page = 0;

        renderPager();
        render();

        prevButton.addEventListener("click", handlePrevClick);
        nextButton.addEventListener("click", handleNextClick);
        pager.addEventListener("click", handlePagerClick);
        window.addEventListener("resize", handleResize);
    }

    window.addEventListener("DOMContentLoaded", init);
}());
