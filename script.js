/* ==========================================================================
   Step 3: Mobile Menu Toggle & Smooth Scrolling
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector("nav ul");

    // Toggle Mobile Menu visibility
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
            // Change hamburger icon to an "X" when open
            menuToggle.innerHTML = navMenu.classList.contains("active") ? "&#10006;" : "&#9776;";
        });

        // Close menu automatically when a link is clicked
        navMenu.querySelectorAll("a").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
                menuToggle.innerHTML = "&#9776;";
            });
        });
    }

    // JavaScript Smooth Scrolling Layout Handler
    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener("click", function(e) {
            e.preventDefault();
            const targetId = this.getAttribute("href");
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });
            }
        });
    });

    /* ==========================================================================
       Step 4: Project Category Filter Feature
       ========================================================================== */
    const filterButtons = document.querySelectorAll(".filter-btn");
    const projects = document.querySelectorAll(".project-card");

    filterButtons.forEach(button => {
        button.addEventListener("click", () => {
            // Remove active style from all buttons, add to current one
            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const category = button.getAttribute("data-category");

            projects.forEach(project => {
                const projectCategory = project.getAttribute("data-category");
                if (category === "all" || projectCategory === category) {
                    project.style.display = "flex"; // Show card
                } else {
                    project.style.display = "none"; // Hide card
                }
            });
            console.log(`Filtering projects by category: ${category}`); // Step 6: Console Debugging
        });
    });

    /* ==========================================================================
       Step 4: Lightbox Modal Effect for Project Images
       ========================================================================== */
    const projectImages = document.querySelectorAll(".project-card img");
    
    // Create the modal container inside HTML via JS dynamically
    const modal = document.createElement("div");
    modal.classList.add("lightbox-modal");
    modal.innerHTML = `
        <span class="close-modal">&times;</span>
        <img class="modal-content" src="" alt="Expanded preview">
        <div class="modal-caption"></div>
    `;
    document.body.appendChild(modal);

    const modalImg = modal.querySelector(".modal-content");
    const modalCaption = modal.querySelector(".modal-caption");
    const closeModal = modal.querySelector(".close-modal");

    projectImages.forEach(img => {
        img.style.cursor = "pointer";
        img.addEventListener("click", () => {
            modal.style.display = "block";
            modalImg.src = img.src;
            modalCaption.textContent = img.alt;
            console.log("Lightbox opened for image: " + img.src); // Step 6: Console Debugging
        });
    });

    // Close the lightbox modal box when clicking "X" or outside the image
    const hideModal = () => { modal.style.display = "none"; };
    closeModal.addEventListener("click", hideModal);
    modal.addEventListener("click", (e) => {
        if (e.target === modal) hideModal();
    });

    /* ==========================================================================
       Step 5: Contact Form Real-Time Validation
       ========================================================================== */
    const form = document.querySelector("form");
    const inputs = form.querySelectorAll("input, textarea");

    // Add error message placeholders beneath input fields dynamically
    inputs.forEach(input => {
        const errorDiv = document.createElement("div");
        errorDiv.classList.add("error-feedback");
        errorDiv.style.color = "#dc3545";
        errorDiv.style.fontSize = "0.85rem";
        errorDiv.style.marginTop = "0.2rem";
        errorDiv.style.display = "none";
        input.parentNode.appendChild(errorDiv);

        // Real-time text box validation event listener
        input.addEventListener("input", () => {
            validateField(input, errorDiv);
        });
    });

    function validateField(input, errorDiv) {
        if (!input.value.trim()) {
            errorDiv.textContent = `${input.previousElementSibling.textContent.replace(':', '')} cannot be empty.`;
            errorDiv.style.display = "block";
            input.style.borderColor = "#dc3545";
            return false;
        } else if (input.type === "email" && !validateEmail(input.value)) {
            errorDiv.textContent = "Please enter a valid email address.";
            errorDiv.style.display = "block";
            input.style.borderColor = "#dc3545";
            return false;
        } else {
            errorDiv.style.display = "none";
            input.style.borderColor = "#1abc9c"; // Turns green when correct
            return true;
        }
    }

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    // Submit Validation Check
    form.addEventListener("submit", (e) => {
        let isFormValid = true;
        inputs.forEach(input => {
            const errorDiv = input.parentNode.querySelector(".error-feedback");
            if (!validateField(input, errorDiv)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            e.preventDefault(); // Stop form submission if mistakes exist
            console.warn("Form submission blocked due to validation errors."); // Step 6: Debugging logs
        } else {
            e.preventDefault(); // Prevent real refresh page behavior for this testing template
            alert("Form submitted successfully! Thank you for your feedback.");
            form.reset();
            inputs.forEach(input => input.style.borderColor = "#ced4da");
            console.log("Form successfully verified and reset.");
        }
    });
});
