const headers = document.querySelectorAll(".accordion-header");

headers.forEach(function(header) {

    header.addEventListener("click", function() {

        const accordion = this.parentElement;
        const content = accordion.querySelector(".accordion-content");

        // Close all other sections
        document.querySelectorAll(".accordion").forEach(function(item) {

            if (item !== accordion) {
                item.classList.remove("active");

                const otherContent =
                    item.querySelector(".accordion-content");

                otherContent.style.maxHeight = null;
            }

        });

        // Toggle clicked section
        accordion.classList.toggle("active");

        if (accordion.classList.contains("active")) {

            content.style.maxHeight =
                content.scrollHeight + "px";

        } else {

            content.style.maxHeight = null;
        }

    });

});


// Contact form
const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name = document.getElementById("name").value;

        alert("Thank you, " + name + "! Your message has been received.");

        contactForm.reset();

    });

}


// Back to top
const topButton = document.getElementById("topBtn");

if (topButton) {

    window.addEventListener("scroll", function() {

        if (window.scrollY > 400) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

    });

    topButton.addEventListener("click", function() {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}