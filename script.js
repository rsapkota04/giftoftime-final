const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

document.querySelectorAll("nav a").forEach(function(link) {
    if (link.getAttribute("href") === currentPage) {
        link.setAttribute("aria-current", "page");
    }
});
const search = document.getElementById("search");
const category = document.getElementById("category");
const locationFilter = document.getElementById("location");
const availability = document.getElementById("availability");

const opportunities =
    document.querySelectorAll(".opportunity");

function filterOpportunities() {

    const keyword = search.value.toLowerCase();
    let count = 0;

    opportunities.forEach(function(card) {

        const matchesSearch =
            card.textContent.toLowerCase().includes(keyword);

        const matchesCategory =
            category.value === "all" ||
            card.dataset.category === category.value;

        const matchesLocation =
            locationFilter.value === "all" ||
            card.dataset.location === locationFilter.value;

        const matchesAvailability =
            availability.value === "all" ||
            card.dataset.availability === availability.value;

        const matches = matchesSearch &&
            matchesCategory &&
            matchesLocation &&
            matchesAvailability;

        card.hidden = !matches;

        if (matches) {
            count++;
        }

    });

    document.getElementById("resultCount").textContent =
        count === 0
        ? "No matching opportunities found."
        : count + " opportunities found.";

}

if (search) {

    search.addEventListener("input", filterOpportunities);
    category.addEventListener("change", filterOpportunities);
    locationFilter.addEventListener("change", filterOpportunities);
    availability.addEventListener("change", filterOpportunities);

    document.getElementById("resetFilters")
        .addEventListener("click", function() {

            search.value = "";
            category.value = "all";
            locationFilter.value = "all";
            availability.value = "all";

            filterOpportunities();
        });

    filterOpportunities();
}
let saved = JSON.parse(
    localStorage.getItem("giftOfTimeSaved") || "[]"
);

document.querySelectorAll(".save").forEach(function(button) {

    button.addEventListener("click", function() {

        const name = button.dataset.name;
        const message = document.getElementById("saveMessage");

        if (!saved.includes(name)) {

            saved.push(name);

            localStorage.setItem(
                "giftOfTimeSaved",
                JSON.stringify(saved)
            );

            message.textContent = name + " has been saved.";

        } else {

            message.textContent = name + " is already saved.";

        }

    });

});

function showSaved() {

    const savedList = document.getElementById("savedList");

    if (!savedList) {
        return;
    }

    savedList.textContent = "";

    if (saved.length === 0) {
        const item = document.createElement("li");
        item.textContent = "No saved opportunities yet.";
        savedList.appendChild(item);
    }

    saved.forEach(function(name, index) {

        const item = document.createElement("li");
        item.textContent = name + " ";

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Remove " + name;

        remove.addEventListener("click", function() {

            saved.splice(index, 1);

            localStorage.setItem(
                "giftOfTimeSaved",
                JSON.stringify(saved)
            );

            showSaved();

        });

        item.appendChild(remove);
        savedList.appendChild(item);

    });

}

showSaved();
const registrationForm =
    document.getElementById("registrationForm");

if (registrationForm) {

    registrationForm.addEventListener("submit", function(event) {

        event.preventDefault();

        document.getElementById("formMessage").textContent =
            "Your practice registration is complete!";

        registrationForm.reset();

    });

}
let records = JSON.parse(
    localStorage.getItem("giftOfTimeHours") || "[]"
);

const hoursForm = document.getElementById("hoursForm");

function showHours() {

    const history = document.getElementById("history");

    if (!history) {
        return;
    }

    history.textContent = "";

    let total = 0;

    records.forEach(function(record, index) {

        total += record.hours;

        const item = document.createElement("li");

        item.textContent =
            record.name + " - " +
            record.date + " - " +
            record.hours + " hours ";

        const remove = document.createElement("button");
        remove.type = "button";
        remove.textContent = "Delete " + record.name;

        remove.addEventListener("click", function() {

            records.splice(index, 1);

            localStorage.setItem(
                "giftOfTimeHours",
                JSON.stringify(records)
            );

            showHours();

        });

        item.appendChild(remove);
        history.appendChild(item);

    });

    document.getElementById("totalHours").textContent =
        total + " hours";

}

if (hoursForm) {

    hoursForm.addEventListener("submit", function(event) {

        event.preventDefault();

        const name =
            document.getElementById("activityName").value;

        const date =
            document.getElementById("activityDate").value;

        const hours =
            Number(document.getElementById("hours").value);

        records.push({
            name: name,
            date: date,
            hours: hours
        });

        localStorage.setItem(
            "giftOfTimeHours",
            JSON.stringify(records)
        );

        showHours();
        hoursForm.reset();

    });

}

const clearData = document.getElementById("clearData");

if (clearData) {

    clearData.addEventListener("click", function() {

        if (confirm("Clear saved opportunities and volunteer hours?")) {

            saved = [];
            records = [];

            localStorage.removeItem("giftOfTimeSaved");
            localStorage.removeItem("giftOfTimeHours");

            showSaved();
            showHours();

        }

    });

}

showHours();