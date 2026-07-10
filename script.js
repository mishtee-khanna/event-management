document.addEventListener("DOMContentLoaded", () => {
    
    // --- 1. MOBILE NAVBAR BURGER ENGINE ---
    const mobileToggle = document.getElementById("mobile-toggle");
    const navLinksObj = document.getElementById("nav-links");

    mobileToggle.addEventListener("click", () => {
        navLinksObj.classList.toggle("open");
    });

    // Close menu when clicking outside or on links
    document.querySelectorAll("#nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinksObj.classList.remove("open");
        });
    });

    // --- 2. EXPLORE BUTTON AUTO-SCROLLER ---
    document.getElementById("explore-btn").addEventListener("click", () => {
        document.getElementById("events").scrollIntoView({ behavior: "smooth" });
    });

    // --- 3. DYNAMIC CATEGORY FILTER MATCH ENGINE ---
    const filterBoxes = document.querySelectorAll(".category-box > div");
    const eventCards = document.querySelectorAll("#event-grid .card");

    filterBoxes.forEach(box => {
        box.addEventListener("click", () => {
            // Remove active classes from filters
            filterBoxes.forEach(b => b.classList.remove("active"));
            box.classList.add("active");

            const filterValue = box.getAttribute("data-filter");

            eventCards.forEach(card => {
                if (filterValue === "all" || card.getAttribute("data-category") === filterValue) {
                    card.classList.remove("hidden");
                } else {
                    card.classList.add("hidden");
                }
            });
        });
    });

    // --- 4. KINETIC CARD TO FORM TUNNEL ROUTING ---
    const cardRegButtons = document.querySelectorAll(".reg-card-btn");
    const eventSelectMenu = document.getElementById("event-select");

    cardRegButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            const chosenEvent = btn.getAttribute("data-event");
            
            // Set input value automatically
            eventSelectMenu.value = chosenEvent;
            
            // Target focus animation smooth-scroll
            document.getElementById("register").scrollIntoView({ behavior: "smooth" });
            eventSelectMenu.focus();
        });
    });

    // --- 5. FORM SUBMISSION INTERACTION ---
    const form = document.getElementById("registration-form");
    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert(`🎉 Success! Your registration for "${eventSelectMenu.value}" has been submitted successfully.`);
        form.reset();
    });
});