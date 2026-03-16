// Check token immediately
const token = localStorage.getItem("token");
if (!token) {
    window.location.href = "admin-login.html";
}

// Logout button
const logoutBtn = document.getElementById("logoutBtn");
logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    window.location.href = "admin-login.html";
});

// Load data when DOM is ready
document.addEventListener("DOMContentLoaded", loadData);

async function loadData() {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "admin-login.html";
        return;
    }

    const tableBody = document.querySelector("#dataTable tbody");

    try {
        const response = await fetch("https://localhost:7004/api/Contact/admin", {
            headers: { "Authorization": "Bearer " + token }
        });

        if (!response.ok) throw new Error("Failed to load data");

        const contacts = await response.json();

        // Mobile-friendly card layout: add data-label to each td
        tableBody.innerHTML = contacts.map(contact => `
            <tr>
                <td data-label="ID">${contact.id}</td>
                <td data-label="Name">${contact.fullName}</td>
                <td data-label="Email">${contact.email}</td>
                <td data-label="Project">${contact.projectTitle}</td>
                <td data-label="Date">${new Date(contact.dateSent).toLocaleDateString()}</td>
                <td data-label="Action">
                    <button class="delete-btn" onclick="deleteContact(${contact.id})">Delete</button>
                </td>
            </tr>
        `).join("");

    } catch (error) {
        tableBody.innerHTML = `<tr><td colspan="6">Error loading data</td></tr>`;
        console.error(error);
    }
}

async function deleteContact(id) {
    const token = localStorage.getItem("token");
    if (!token) {
        window.location.href = "admin-login.html";
        return;
    }

    if (!confirm("Are you sure you want to delete this record?")) return;

    try {
        const response = await fetch(`https://localhost:7004/api/Contact/${id}`, {
            method: "DELETE",
            headers: { "Authorization": "Bearer " + token }
        });

        if (!response.ok) throw new Error("Delete failed");

        alert("Deleted successfully");
        loadData(); // reload table

    } catch (error) {
        alert("Error deleting record");
        console.error(error);
    }
}