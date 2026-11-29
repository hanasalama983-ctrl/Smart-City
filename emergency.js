// =========================================
// EMERGENCY PAGE
// =========================================


// =========================================
// HTML ELEMENTS
// =========================================

const searchInput = document.querySelector(".search-box input");

const emergencyList = document.querySelector(".emergency-list");

const recentHeader = document.querySelector(".recent-header");

const menuItems = document.querySelectorAll(".menu-item");


// =========================================
// SIDEBAR MENU
// =========================================

menuItems.forEach(item => {

    item.addEventListener("click", function (e) {

        const href = this.getAttribute("href");

        // Prevent navigation for placeholder links
        if (href === "#") {
            e.preventDefault();
        }

        // Update active menu item
        menuItems.forEach(link => {
            link.classList.remove("active");
        });

        this.classList.add("active");

    });

});


// =========================================
// SEARCH EMERGENCIES
// =========================================

if (searchInput && emergencyList) {

    searchInput.addEventListener("input", function () {

        const searchValue = this.value.trim().toLowerCase();

        const emergencyItems =
            emergencyList.querySelectorAll(".emergency-item");

        emergencyItems.forEach(item => {

            const text = item.textContent.toLowerCase();

            item.style.display = text.includes(searchValue)
                ? "flex"
                : "none";

        });

    });

}


// =========================================
// CREATE REPORT BUTTON
// =========================================

const reportButton = document.createElement("button");

reportButton.type = "button";
reportButton.className = "report-emergency-btn";

reportButton.innerHTML = `
    <i class="fa-solid fa-plus"></i>
    <span>Report Emergency</span>
`;

recentHeader.appendChild(reportButton);


// =========================================
// MODAL STYLES
// =========================================

const modalStyles = document.createElement("style");

modalStyles.textContent = `

.report-emergency-btn {
    margin-left: auto;

    display: flex;
    align-items: center;
    justify-content: center;

    gap: 8px;

    padding: 10px 16px;

    background: #c93649;
    color: white;

    border: none;
    border-radius: 10px;

    font-size: 14px;
    font-weight: 700;

    white-space: nowrap;

    cursor: pointer;

    transition: background .2s, transform .2s;
}

.report-emergency-btn:hover {
    background: #e74758;
    transform: translateY(-2px);
}


.emergency-modal {
    position: fixed;
    inset: 0;

    z-index: 9999;

    display: flex;
    align-items: center;
    justify-content: center;

    padding: 20px;

    background: rgba(0, 12, 20, .75);
    backdrop-filter: blur(8px);
}


.emergency-modal-content {
    width: 100%;
    max-width: 480px;

    max-height: 90vh;
    overflow-y: auto;

    padding: 25px;

    background: #002432;

    border: 1px solid rgba(70, 190, 220, .35);
    border-radius: 20px;

    box-shadow: 0 15px 45px rgba(0, 0, 0, .4);
}


.emergency-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;

    gap: 15px;

    margin-bottom: 25px;
}


.emergency-modal-header h2 {
    color: #f4fbff;
    font-size: 23px;
}


.emergency-modal-close {
    width: 36px;
    height: 36px;

    display: flex;
    align-items: center;
    justify-content: center;

    background: rgba(255, 255, 255, .08);
    color: #d9edf3;

    border: none;
    border-radius: 50%;

    font-size: 18px;

    cursor: pointer;
}


.emergency-modal-close:hover {
    background: rgba(255, 70, 70, .25);
}


.emergency-form {
    display: flex;
    flex-direction: column;

    gap: 16px;
}


.emergency-form label {
    display: flex;
    flex-direction: column;

    gap: 8px;

    color: #d9edf3;

    font-size: 14px;
    font-weight: 600;
}


.emergency-form input,
.emergency-form select,
.emergency-form textarea {
    width: 100%;

    padding: 12px 14px;

    background: rgba(0, 15, 25, .65);
    color: white;

    border: 1px solid rgba(70, 170, 200, .35);
    border-radius: 10px;

    outline: none;

    font-family: Arial, sans-serif;
    font-size: 14px;
}


.emergency-form input:focus,
.emergency-form select:focus,
.emergency-form textarea:focus {
    border-color: #40b8d5;
}


.emergency-form select option {
    background: #002432;
    color: white;
}


.emergency-form textarea {
    min-height: 100px;
    resize: vertical;
}


.emergency-form button[type="submit"] {
    min-height: 46px;

    margin-top: 5px;

    background: #c93649;
    color: white;

    border: none;
    border-radius: 10px;

    font-size: 15px;
    font-weight: 700;

    cursor: pointer;

    transition: background .2s;
}


.emergency-form button[type="submit"]:hover {
    background: #e74758;
}


.emergency-item {
    padding: 12px 0;

    border-bottom: 1px solid rgba(120, 220, 240, .13);
}


.emergency-item:last-child {
    border-bottom: none;
}


.emergency-item .status-badge {
    cursor: pointer;

    border: none;

    transition: opacity .2s;
}


.emergency-item .status-badge:hover {
    opacity: .85;
}


.status-badge.pending {
    background: #687b91;
}


.status-badge.resolved {
    background: #159b7d;
}


.emergency-empty {
    padding: 20px 10px;

    color: #a9c6d0;

    font-size: 14px;
    text-align: center;
}


@media (max-width: 760px) {

    .report-emergency-btn {
        padding: 8px 10px;
        font-size: 12px;
    }

    .emergency-modal-content {
        padding: 20px;
    }

    .emergency-modal-header h2 {
        font-size: 20px;
    }

}

`;

document.head.appendChild(modalStyles);


// =========================================
// CREATE EMERGENCY MODAL
// =========================================

const emergencyModal = document.createElement("div");

emergencyModal.className = "emergency-modal";

emergencyModal.style.display = "none";

emergencyModal.innerHTML = `

    <div class="emergency-modal-content">

        <div class="emergency-modal-header">

            <h2>
                <i class="fa-solid fa-triangle-exclamation"
                   style="color:#ff4e60;"></i>

                Report Emergency
            </h2>

            <button
                type="button"
                class="emergency-modal-close"
                aria-label="Close">

                <i class="fa-solid fa-xmark"></i>

            </button>

        </div>


        <form class="emergency-form">

            <label>

                Emergency Type

                <select name="type" required>

                    <option value="">Select emergency type</option>

                    <option value="Medical Emergency">
                        Medical Emergency
                    </option>

                    <option value="Fire Emergency">
                        Fire Emergency
                    </option>

                    <option value="Traffic Accident">
                        Traffic Accident
                    </option>

                    <option value="Smoke Alert">
                        Smoke Alert
                    </option>

                    <option value="Other Emergency">
                        Other Emergency
                    </option>

                </select>

            </label>


            <label>

                Location

                <input
                    type="text"
                    name="location"
                    placeholder="Enter emergency location"
                    required
                    maxlength="100">

            </label>


            <label>

                Description

                <textarea
                    name="description"
                    placeholder="Describe the emergency..."
                    required
                    maxlength="500"></textarea>

            </label>


            <button type="submit">

                <i class="fa-solid fa-paper-plane"></i>

                Submit Emergency

            </button>

        </form>

    </div>

`;

document.body.appendChild(emergencyModal);


// =========================================
// OPEN MODAL
// =========================================

function openEmergencyModal() {

    emergencyModal.style.display = "flex";

    document.body.style.overflow = "hidden";

    const firstInput =
        emergencyModal.querySelector("select");

    firstInput.focus();

}

reportButton.addEventListener("click", openEmergencyModal);


// =========================================
// CLOSE MODAL
// =========================================

function closeEmergencyModal() {

    emergencyModal.style.display = "none";

    document.body.style.overflow = "";

}

const closeButton =
    emergencyModal.querySelector(".emergency-modal-close");

closeButton.addEventListener("click", closeEmergencyModal);


// Close when clicking outside the modal

emergencyModal.addEventListener("click", function (e) {

    if (e.target === emergencyModal) {
        closeEmergencyModal();
    }

});


// Close using Escape

document.addEventListener("keydown", function (e) {

    if (e.key === "Escape" &&
        emergencyModal.style.display === "flex") {

        closeEmergencyModal();

    }

});


// =========================================
// SUBMIT EMERGENCY
// =========================================

const emergencyForm =
    emergencyModal.querySelector(".emergency-form");

emergencyForm.addEventListener("submit", function (e) {

    e.preventDefault();

    const formData = new FormData(this);

    const emergencyType = formData.get("type").trim();

    const location = formData.get("location").trim();

    const description = formData.get("description").trim();


    if (!emergencyType || !location || !description) {
        return;
    }


    // Create emergency item

    const emergencyItem = document.createElement("div");

    emergencyItem.className = "emergency-item";


    // Emergency name

    const emergencyName = document.createElement("div");

    emergencyName.className = "emergency-name";


    const emergencyIcon = document.createElement("i");

    emergencyIcon.className =
        "fa-solid fa-triangle-exclamation medical-icon";


    const emergencyText = document.createElement("span");

    emergencyText.textContent = emergencyType;


    emergencyName.appendChild(emergencyIcon);

    emergencyName.appendChild(emergencyText);


    // Emergency status

    const statusBadge = document.createElement("button");

    statusBadge.type = "button";

    statusBadge.className = "status-badge pending";

    statusBadge.textContent = "Pending";

    statusBadge.setAttribute(
        "aria-label",
        "Change emergency status"
    );


    // Emergency details

    emergencyItem.title =
        "Location: " + location + "\n" +
        "Description: " + description;


    emergencyItem.appendChild(emergencyName);

    emergencyItem.appendChild(statusBadge);


    // Add to emergency list

    emergencyList.prepend(emergencyItem);


    // Update search results

    if (searchInput && searchInput.value.trim()) {

        const searchValue =
            searchInput.value.trim().toLowerCase();

        emergencyItem.style.display =
            emergencyItem.textContent.toLowerCase()
                .includes(searchValue)
                ? "flex"
                : "none";

    }


    // Reset form and close modal

    emergencyForm.reset();

    closeEmergencyModal();


    // Confirmation

    alert("Emergency reported successfully!");

});


// =========================================
// CHANGE EMERGENCY STATUS
// =========================================

emergencyList.addEventListener("click", function (e) {

    const badge = e.target.closest(".status-badge");

    if (!badge) return;


    const statuses = [

        {
            text: "Pending",
            className: "pending"
        },

        {
            text: "Responding",
            className: "responding"
        },

        {
            text: "Resolved",
            className: "resolved"
        }

    ];


    const currentIndex = statuses.findIndex(status =>
        badge.classList.contains(status.className)
    );


    const nextIndex =
        (currentIndex + 1) % statuses.length;


    const nextStatus = statuses[nextIndex];


    badge.classList.remove(
        "pending",
        "responding",
        "resolved",
        "progress"
    );


    badge.classList.add(nextStatus.className);

    badge.textContent = nextStatus.text;

});