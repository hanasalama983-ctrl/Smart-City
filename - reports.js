// ================= SEARCH REPORTS =================

const searchInput = document.getElementById("searchInput");
const reportsTable = document.getElementById("reportsTable");

searchInput.addEventListener("input", function () {
    const searchValue = this.value.toLowerCase();

    const rows = reportsTable.querySelectorAll(".report-row");

    rows.forEach(row => {
        const rowText = row.textContent.toLowerCase();

        row.style.display = rowText.includes(searchValue) ? "" : "none";
    });
});


// ================= UPDATE STATISTICS =================

function updateStatistics() {
    const rows = reportsTable.querySelectorAll(".report-row");

    let total = rows.length;
    let resolved = 0;
    let inProgress = 0;

    rows.forEach(row => {
        const status = row.querySelector(".table-status");

        if (status?.classList.contains("resolved")) {
            resolved++;
        } else if (status?.classList.contains("progress")) {
            inProgress++;
        }
    });

    document.getElementById("totalReports").textContent = total;
    document.getElementById("resolvedReports").textContent = resolved;
    document.getElementById("progressReports").textContent = inProgress;
}


// ================= INITIALIZE =================

updateStatistics();