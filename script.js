
document.addEventListener("DOMContentLoaded", function () {

    /* =========================
       MOBILE NAVIGATION
    ========================= */

    const menuToggle = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navLinks = navMenu.querySelectorAll("a");

    menuToggle.addEventListener("click", function () {
        const isOpen = navMenu.classList.toggle("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close navigation menu" : "Open navigation menu"
        );
    });

    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("open");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Open navigation menu");
        });
    });


    /* =========================
       MENU CATEGORY FILTERS
    ========================= */

    const filterButtons = document.querySelectorAll(".filter-button");
    const foodCards = document.querySelectorAll(".food-card");

    filterButtons.forEach(function (button) {

        button.addEventListener("click", function () {

            const selectedCategory = button.dataset.filter;

            filterButtons.forEach(function (item) {
                item.classList.remove("active");
            });

            button.classList.add("active");

            foodCards.forEach(function (card) {

                const cardCategory = card.dataset.category;

                if (
                    selectedCategory === "all" ||
                    selectedCategory === cardCategory
                ) {
                    card.hidden = false;
                } else {
                    card.hidden = true;
                }

            });

        });

    });


    /* =========================
       GALLERY LIGHTBOX
    ========================= */

    const galleryItems = document.querySelectorAll(".gallery-item");
    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const lightboxClose = document.getElementById("lightbox-close");

    function closeLightbox() {
        lightbox.classList.remove("open");
        lightbox.setAttribute("aria-hidden", "true");
        lightboxImage.src = "";
        document.body.style.overflow = "";
    }

    galleryItems.forEach(function (item) {

        item.addEventListener("click", function () {

            const imageUrl = item.dataset.image;
            const imageDescription = item.querySelector("img").alt;

            lightboxImage.src = imageUrl;
            lightboxImage.alt = imageDescription;

            lightbox.classList.add("open");
            lightbox.setAttribute("aria-hidden", "false");

            document.body.style.overflow = "hidden";

        });

    });

    lightboxClose.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (event) {
        if (event.target === lightbox) {
            closeLightbox();
        }
    });

    document.addEventListener("keydown", function (event) {
        if (event.key === "Escape" && lightbox.classList.contains("open")) {
            closeLightbox();
        }
    });


    /* =========================
       RESERVATION FORM
    ========================= */

    const reservationForm = document.querySelector(".reservation-form");
    const bookingMessage = document.getElementById("booking-message");
    const formHeading = document.querySelector(".form-heading");
    const confirmationText = document.getElementById("confirmation-text");
    const reservationDate = document.getElementById("date");

    // Set today's date as the earliest selectable date
    function getLocalDate() {
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, "0");
        const day = String(today.getDate()).padStart(2, "0");

        return `${year}-${month}-${day}`;
    }

    reservationDate.min = getLocalDate();

    // Create the Make Another Reservation button
    const anotherButton = document.createElement("button");

    anotherButton.type = "button";
    anotherButton.className = "another-reservation-button";

    anotherButton.innerHTML = `
        <svg xmlns="http://www.w3.org/2000/svg"
             width="18"
             height="18"
             viewBox="0 0 24 24"
             fill="none"
             stroke="currentColor"
             stroke-width="2"
             stroke-linecap="round"
             stroke-linejoin="round"
             aria-hidden="true">
            <rect x="3" y="5" width="18" height="16" rx="2"></rect>
            <path d="M16 3v4"></path>
            <path d="M8 3v4"></path>
            <path d="M3 11h18"></path>
        </svg>
        <span>Make Another Reservation</span>
    `;

    bookingMessage.appendChild(anotherButton);

    // Submit reservation
    reservationForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const date = reservationDate.value;
        const time = document.getElementById("time").value;
        const guests = document.getElementById("guests").value;
        const specialRequest = document.getElementById("message").value.trim();

        // Validate name
        const namePattern = /^[A-Za-z][A-Za-z '\-]{1,59}$/;

        if (!namePattern.test(name)) {
            alert("Please enter a valid name.");
            return;
        }

        // Validate email
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Validate Indian mobile number
        const phonePattern = /^[6-9][0-9]{9}$/;

        if (!phonePattern.test(phone)) {
            alert("Please enter a valid 10-digit Indian mobile number.");
            return;
        }

        // Validate date
        if (!date || date < getLocalDate()) {
            alert("Please select today or a future date.");
            return;
        }

        // Format date
        const selectedDate = new Date(date + "T00:00:00");

        const formattedDate = selectedDate.toLocaleDateString("en-IN", {
            day: "numeric",
            month: "long",
            year: "numeric"
        });

        // Build confirmation
        let confirmation = 
            "Thank you, " + name +
            "! Your reservation request has been received for " +
            formattedDate + " at " + time +
            " for " + guests +
            ". We look forward to seeing you at The Urban Plate!";

        if (specialRequest) {
            confirmation += " Your special request: " + specialRequest;
        }

        confirmationText.textContent = confirmation;

        // Hide form and display success screen
        formHeading.style.display = "none";
        reservationForm.style.display = "none";
        bookingMessage.style.display = "block";

        // Move the page to the reservation section
        bookingMessage.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    /* =========================
       MAKE ANOTHER RESERVATION
    ========================= */

    anotherButton.addEventListener("click", function () {

        reservationForm.reset();

        reservationDate.min = getLocalDate();

        bookingMessage.style.display = "none";
        reservationForm.style.display = "grid";
        formHeading.style.display = "block";

        reservationForm.scrollIntoView({
            behavior: "smooth",
            block: "center"
        });

    });


    /* =========================
       AUTOMATIC FOOTER YEAR
    ========================= */

    document.getElementById("current-year").textContent =
        new Date().getFullYear();

});
