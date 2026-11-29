/* =========================================
   SIDEBAR MENU
========================================= */

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

    item.addEventListener("click", function (event) {

        const href = this.getAttribute("href");

        if (href === "#") {
            event.preventDefault();
        }

        menuItems.forEach(link => {
            link.classList.remove("active");
        });

        this.classList.add("active");

    });

});


/* =========================================
   SEARCH ALERTS
========================================= */

const searchInput = document.getElementById("searchInput");

if (searchInput) {

    const alerts = document.querySelectorAll(".alert-item");

    searchInput.addEventListener("input", function () {

        const searchValue = this.value.trim().toLowerCase();

        alerts.forEach(alert => {

            const alertText = alert.textContent.toLowerCase();

            alert.style.display = alertText.includes(searchValue)
                ? "flex"
                : "none";

        });

    });

}


/* =========================================
   QUICK ACTIONS
========================================= */

const actionMessages = {
    parking: "Manage Parking selected",
    gate: "Open Gate selected",
    alert: "Send Alert selected",
    irrigation: "Irrigation selected"
};

const actionButtons = document.querySelectorAll(".action-card");

actionButtons.forEach(button => {

    button.addEventListener("click", function () {

        const message = actionMessages[this.dataset.action];

        if (message) {
            alert(message);
        }

    });

});