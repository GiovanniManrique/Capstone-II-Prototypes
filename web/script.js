const sampleTickets = [
    {
        id: "1024",
        owner: "employee",
        title: "Laptop not turning on",
        category: "Hardware",
        priority: "High",
        status: "In Progress",
        submitted: "May 18, 2026 - 9:14 AM",
        updated: "May 20, 2026 - 2:40 PM",
        description: "Laptop fails to boot after a recent operating system update. User reports a repeated restart loop.",
        assignedTo: "IT Support Team",
        history: [
            "May 18 - Ticket submitted by employee",
            "May 18 - Ticket reviewed by IT Support",
            "May 19 - Assigned to hardware support",
            "May 20 - Status changed to In Progress"
        ]
    },
    {
        id: "1019",
        owner: "employee",
        title: "VPN not connecting",
        category: "Network",
        priority: "Medium",
        status: "Open",
        submitted: "May 19, 2026 - 10:22 AM",
        updated: "May 19, 2026 - 10:22 AM",
        description: "User is unable to connect to the company VPN from a home network.",
        assignedTo: "Unassigned",
        history: [
            "May 19 - Ticket submitted by employee",
            "May 19 - Ticket created with Open status"
        ]
    },
    {
        id: "1008",
        owner: "other",
        title: "Outlook not syncing",
        category: "Software",
        priority: "Low",
        status: "Closed",
        submitted: "May 12, 2026 - 8:45 AM",
        updated: "May 15, 2026 - 4:12 PM",
        description: "Outlook inbox stopped syncing on the user workstation.",
        assignedTo: "Email Support",
        history: [
            "May 12 - Ticket submitted by employee",
            "May 13 - Assigned to Email Support",
            "May 14 - Status changed to In Progress",
            "May 15 - Issue resolved and ticket closed"
        ]
    },
    {
        id: "1031",
        owner: "other",
        title: "Printer access request",
        category: "Access",
        priority: "Medium",
        status: "Resolved",
        submitted: "May 20, 2026 - 1:05 PM",
        updated: "May 21, 2026 - 11:30 AM",
        description: "Employee needs access to the shared department printer.",
        assignedTo: "Help Desk",
        history: [
            "May 20 - Ticket submitted by employee",
            "May 20 - Assigned to Help Desk",
            "May 21 - Printer access granted",
            "May 21 - Status changed to Resolved"
        ]
    }
];

function login(event) {
    event.preventDefault();

    const username = document.getElementById("username").value.trim();
    const role = document.getElementById("role").value;

    localStorage.setItem("user", username);
    localStorage.setItem("role", role);

    window.location = "dashboard.html";
}

function getRole() {
    return localStorage.getItem("role") || "Employee";
}

function getUser() {
    return localStorage.getItem("user") || "User";
}

function setupPage() {
    buildNavigation();
    enforceRoleAccess();
}

function buildNavigation() {
    const nav = document.getElementById("navLinks");

    if (!nav) {
        return;
    }

    const role = getRole();
    let links = "";

    if (role === "Employee") {
        links = `
            <a href="dashboard.html">Dashboard</a>
            <a href="new-ticket.html">New Ticket</a>
            <a href="tickets.html">My Tickets</a>
            <a href="index.html">Logout</a>
        `;
    }

    if (role === "IT Support") {
        links = `
            <a href="dashboard.html">Dashboard</a>
            <a href="tickets.html">Tickets</a>
            <a href="inventory.html">Inventory</a>
            <a href="index.html">Logout</a>
        `;
    }

    if (role === "System Admin") {
        links = `
            <a href="dashboard.html">Dashboard</a>
            <a href="tickets.html">Tickets</a>
            <a href="inventory.html">Inventory</a>
            <a href="admin.html">Administration</a>
            <a href="index.html">Logout</a>
        `;
    }

    nav.innerHTML = links;

    const currentPage = window.location.pathname.split("/").pop();

    const navLinks = nav.querySelectorAll("a");

    navLinks.forEach(link => {
        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }
    });
}

function enforceRoleAccess() {
    const role = getRole();
    const currentPage = window.location.pathname.split("/").pop();

    if (role === "Employee" && (currentPage === "inventory.html" || currentPage === "admin.html")) {
        window.location = "dashboard.html";
    }

    if (role === "IT Support" && currentPage === "admin.html") {
        window.location = "dashboard.html";
    }
}

function getVisibleTickets() {
    const role = getRole();

    if (role === "Employee") {
        return sampleTickets.filter(ticket => ticket.owner === "employee");
    }

    return sampleTickets;
}

function loadDashboard() {
    setupPage();

    const user = getUser();
    const role = getRole();

    const welcomeText = document.getElementById("welcomeText");

    if (welcomeText) {
        welcomeText.innerText = "Welcome back, " + user + " - " + role;
    }

    const visibleTickets = getVisibleTickets();

    const openCount = visibleTickets.filter(ticket => ticket.status === "Open" || ticket.status === "In Progress").length;
    const resolvedCount = visibleTickets.filter(ticket => ticket.status === "Resolved" || ticket.status === "Closed").length;

    document.getElementById("openCount").innerText = openCount;
    document.getElementById("resolvedCount").innerText = resolvedCount;

    const recentActivity = document.getElementById("recentActivity");

    if (recentActivity) {
        recentActivity.innerHTML = "";

        visibleTickets.slice(0, 3).forEach(ticket => {
            const item = document.createElement("div");
            item.className = "activityItem";

            item.innerHTML = `
                <strong>#${ticket.id} ${ticket.title}</strong>
                <p>${ticket.status} - Last updated ${ticket.updated}</p>
            `;

            recentActivity.appendChild(item);
        });
    }

    const focusTitle = document.getElementById("focusTitle");
    const focusText = document.getElementById("focusText");
    const mainAction = document.getElementById("mainAction");

    if (role === "Employee") {
        focusTitle.innerText = "Employee Workspace";
        focusText.innerText = "Submit new support requests and review the progress of your existing tickets.";
        mainAction.innerText = "Create New Ticket";
        mainAction.href = "new-ticket.html";
    }

    if (role === "IT Support") {
        focusTitle.innerText = "IT Support Workspace";
        focusText.innerText = "Review incoming tickets, monitor service progress, and check inventory information.";
        mainAction.innerText = "Review Ticket Queue";
        mainAction.href = "tickets.html";
    }

    if (role === "System Admin") {
        focusTitle.innerText = "Administrator Workspace";
        focusText.innerText = "Monitor ticket activity, inventory records, and role-based access rules.";
        mainAction.innerText = "Open Administration";
        mainAction.href = "admin.html";
    }
}

function loadTicketDashboard() {
    setupPage();

    const role = getRole();

    if (role === "Employee") {
        document.getElementById("ticketPageTitle").innerText = "My Tickets";
        document.getElementById("ticketPageSubtitle").innerText = "Review your submitted requests and progress history.";
        document.getElementById("ticketTableTitle").innerText = "My Submitted Tickets";
    }

    const tableBody = document.getElementById("ticketTableBody");

    if (!tableBody) {
        return;
    }

    tableBody.innerHTML = "";

    const ticketsToShow = getVisibleTickets();

    ticketsToShow.forEach(ticket => {
        const row = document.createElement("tr");

        row.innerHTML = `
            <td>#${ticket.id}</td>
            <td>
                <strong>${ticket.title}</strong>
                <p class="tableSub">${ticket.category} - ${ticket.priority} priority</p>
            </td>
            <td><span class="badge ${getStatusClass(ticket.status)}">${ticket.status}</span></td>
            <td>${ticket.submitted}</td>
            <td>${ticket.updated}</td>
            <td>
                <a class="smallButton" href="ticket-details.html?id=${ticket.id}">View Details</a>
            </td>
        `;

        tableBody.appendChild(row);
    });
}

function loadTicketDetailsPage() {
    setupPage();

    const params = new URLSearchParams(window.location.search);
    let ticketId = params.get("id");

    if (!ticketId) {
        ticketId = getVisibleTickets()[0].id;
    }

    const visibleTickets = getVisibleTickets();
    const ticket = visibleTickets.find(item => item.id === ticketId);
    const detailsPanel = document.getElementById("ticketDetailsPage");

    if (!ticket || !detailsPanel) {
        detailsPanel.innerHTML = `
            <h2>Ticket Not Found</h2>
            <p>The selected ticket could not be found or is not available for your role.</p>
            <a class="actionButton" href="tickets.html">Back to Tickets</a>
        `;
        return;
    }

    let historyItems = "";

    ticket.history.forEach(update => {
        historyItems += `<li>${update}</li>`;
    });

    detailsPanel.innerHTML = `
        <div class="detailHeader">
            <div>
                <p class="eyebrow">Ticket #${ticket.id}</p>
                <h2>${ticket.title}</h2>
            </div>
            <span class="badge ${getStatusClass(ticket.status)}">${ticket.status}</span>
        </div>

        <div class="detailGrid wideDetailGrid">
            <div>
                <p class="detailLabel">Submitted</p>
                <strong>${ticket.submitted}</strong>
            </div>
            <div>
                <p class="detailLabel">Last Updated</p>
                <strong>${ticket.updated}</strong>
            </div>
            <div>
                <p class="detailLabel">Assigned To</p>
                <strong>${ticket.assignedTo}</strong>
            </div>
            <div>
                <p class="detailLabel">Category</p>
                <strong>${ticket.category}</strong>
            </div>
            <div>
                <p class="detailLabel">Priority</p>
                <strong>${ticket.priority}</strong>
            </div>
        </div>

        <div class="descriptionBox">
            <p class="detailLabel">Description</p>
            <p>${ticket.description}</p>
        </div>

        <div class="historyBox">
            <p class="detailLabel">Status History</p>
            <ul>${historyItems}</ul>
        </div>
    `;
}

function submitNewTicket(event) {
    event.preventDefault();

    document.getElementById("ticketSubmitMessage").innerText = "Ticket submitted successfully. It is now ready for IT review.";

    document.getElementById("newTicketTitle").value = "";
    document.getElementById("newTicketDescription").value = "";
}

function filterTickets() {
    const searchInput = document.getElementById("ticketSearch").value.toLowerCase();
    const table = document.getElementById("ticketTable");
    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {
        const rowText = rows[i].innerText.toLowerCase();
        rows[i].style.display = rowText.includes(searchInput) ? "" : "none";
    }
}

function getCurrentTicketIndex() {
    const params = new URLSearchParams(window.location.search);
    const ticketId = params.get("id");
    const visibleTickets = getVisibleTickets();

    return visibleTickets.findIndex(ticket => ticket.id === ticketId);
}

function goToNextTicket() {
    const visibleTickets = getVisibleTickets();
    let currentIndex = getCurrentTicketIndex();

    if (currentIndex === -1) {
        currentIndex = 0;
    }

    let nextIndex = currentIndex + 1;

    if (nextIndex >= visibleTickets.length) {
        nextIndex = 0;
    }

    window.location = "ticket-details.html?id=" + visibleTickets[nextIndex].id;
}

function goToPreviousTicket() {
    const visibleTickets = getVisibleTickets();
    let currentIndex = getCurrentTicketIndex();

    if (currentIndex === -1) {
        currentIndex = 0;
    }

    let previousIndex = currentIndex - 1;

    if (previousIndex < 0) {
        previousIndex = visibleTickets.length - 1;
    }

    window.location = "ticket-details.html?id=" + visibleTickets[previousIndex].id;
}

function getStatusClass(status) {
    if (status === "Open") {
        return "open";
    }

    if (status === "In Progress") {
        return "progress";
    }

    if (status === "Resolved") {
        return "resolved";
    }

    if (status === "Closed") {
        return "closed";
    }

    return "stock";
}

function filterAssets() {
    const searchInput = document.getElementById("assetSearch").value.toLowerCase();
    const statusFilter = document.getElementById("assetStatusFilter").value;

    const table = document.getElementById("assetTable");
    const rows = table.getElementsByTagName("tr");

    for (let i = 1; i < rows.length; i++) {
        const rowText = rows[i].innerText.toLowerCase();
        const statusText = rows[i].cells[4].innerText;

        const matchesSearch = rowText.includes(searchInput);
        const matchesStatus = statusFilter === "All" || statusText === statusFilter;

        rows[i].style.display = matchesSearch && matchesStatus ? "" : "none";
    }
}