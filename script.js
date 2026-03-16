document.addEventListener("DOMContentLoaded", function () {

    /* ============================
       MOBILE MENU TOGGLE
    ============================ */
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");

    if (menuToggle && menu) {
        menuToggle.addEventListener("click", function () {
            menu.classList.toggle("active");
        });
    }


    /* ============================
       CONTACT FORM SUBMISSION
    ============================ */
    const form = document.getElementById("contactForm");

    if (!form) return; // Stop if form doesn't exist on this page

    form.addEventListener("submit", async function (e) {
        e.preventDefault();

        // Collect form data
        const data = {
            fullName: document.getElementById("fullName")?.value.trim(),
            email: document.getElementById("email")?.value.trim(),
            phoneNumber: document.getElementById("phone")?.value.trim(),
            projectTitle: document.getElementById("projectTitle")?.value.trim(),
            projectDescription: document.getElementById("description")?.value.trim()
        };

        // Basic frontend validation
        if (!data.fullName || !data.email || !data.projectTitle || !data.projectDescription) {
            alert("Please fill all required fields.");
            return;
        }

        try {
            const response = await fetch("https://localhost:7004/api/Contact", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(data)
            });

            // If server responds with error
            if (!response.ok) {
                const errorText = await response.text();
                console.error("Server Error:", errorText);
                alert("Server error. Please try again.");
                return;
            }

            // If server returns JSON message
            let result;
            try {
                result = await response.json();
            } catch {
                result = null;
            }

            alert(result?.message || "Message sent successfully! We will contact you soon.");

            form.reset();

        } catch (error) {
            console.error("Network Error:", error);
            alert("Unable to connect to server. Make sure API is running.");
        }
    });

});