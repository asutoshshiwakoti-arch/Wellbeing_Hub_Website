var events = [
    {
        id: "e1",
        date: "2026-12-03",
        time: "11:00",
        title: "Chair Exercise taster",
        topic: "activity",
        place: "Main hall"
    },
    {
        id: "e2",
        date: "2026-12-05",
        time: "10:00",
        title: "Community Coffee morning",
        topic: "social",
        place: "Cafe"
    },
    {
        id: "e3",
        date: "2026-12-09",
        time: "18:00",
        title: "Better Sleep workshop",
        topic: "mental",
        place: "Room 2"
    },
    {
        id: "e4",
        date: "2026-12-11",
        time: "09:30",
        title: "Stay and Play winter session",
        topic: "family",
        place: "Family room"
    },
    {
        id: "e5",
        date: "2026-12-15",
        time: "14:00",
        title: "Get online with confidence",
        topic: "social",
        place: "Library corner"
    },
    {
        id: "e6",
        date: "2026-12-18",
        time: "10:30",
        title: "Winter wellbeing walk",
        topic: "activity",
        place: "Main entrance"
    },
    {
        id: "e7",
        date: "2027-01-06",
        time: "18:00",
        title: "Managing stress workshop",
        topic: "mental",
        place: "Room 2"
    },
    {
        id: "e8",
        date: "2027-01-09",
        time: "10:00",
        title: "Family activity morning",
        topic: "family",
        place: "Main hall"
    }
];

var monthNames = ["January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"];
var dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];

function makeDateText(date) {
    var year = date.getFullYear();
    var month = date.getMonth() + 1;
    var day = date.getDate();

    if (month < 10) {
        month = "0" + month;
    }
    if (day < 10) {
        day = "0" + day;
    }

    return year + "-" + month + "-" + day;
}

function showDate(dateText) {
    var date = new Date(dateText + "T12:00:00");
    return dayNames[date.getDay()] + " " + date.getDate() + " " + monthNames[date.getMonth()] + " " + date.getFullYear();
}

function emailLooksOk(email) {
    var atPosition = email.indexOf("@");
    var dotPosition = email.lastIndexOf(".");

    if (atPosition < 1) {
        return false;
    }
    if (dotPosition < atPosition + 2) {
        return false;
    }
    if (dotPosition === email.length - 1) {
        return false;
    }
    if (email.indexOf(" ") !== -1) {
        return false;
    }
    return true;
}

function countDigits(text) {
    var count = 0;
    for (var i = 0; i < text.length; i++) {
        if (text[i] >= "0" && text[i] <= "9") {
            count = count + 1;
        }
    }
    return count;
}

var todayText = makeDateText(new Date());
var upcomingEvents = [];

for (var i = 0; i < events.length; i++) {
    if (events[i].date >= todayText) {
        upcomingEvents.push(events[i]);
    }
}
if (upcomingEvents.length === 0) {
    upcomingEvents = events;
}

function getFromAddress(name) {
    var params = new URLSearchParams(window.location.search);
    return params.get(name);
}

function fillSummary(listElement, rows) {
    listElement.innerHTML = "";

    for (var i = 0; i < rows.length; i++) {
        var row = document.createElement("div");
        row.className = "summary-row";

        var label = document.createElement("dt");
        label.textContent = rows[i][0];

        var value = document.createElement("dd");
        value.textContent = rows[i][1];

        row.appendChild(label);
        row.appendChild(value);
        listElement.appendChild(row);
    }
}

document.documentElement.classList.add("js");

var menuButton = document.getElementById("menu-button");
var mainNav = document.getElementById("main-nav");

menuButton.addEventListener("click", function () {
    if (mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
    } else {
        mainNav.classList.add("open");
        menuButton.setAttribute("aria-expanded", "true");
    }
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && mainNav.classList.contains("open")) {
        mainNav.classList.remove("open");
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.focus();
    }
});

var textButton = document.getElementById("text-size-button");

function setLargeText(turnOn) {
    if (turnOn) {
        document.documentElement.classList.add("large-text");
        textButton.setAttribute("aria-pressed", "true");
        localStorage.setItem("largeText", "yes");
    } else {
        document.documentElement.classList.remove("large-text");
        textButton.setAttribute("aria-pressed", "false");
        localStorage.setItem("largeText", "no");
    }
}

textButton.addEventListener("click", function () {
    var isOn = document.documentElement.classList.contains("large-text");
    setLargeText(!isOn);
});

if (localStorage.getItem("largeText") === "yes") {
    setLargeText(true);
}

function showErrors(problems) {
    var errorBox = document.getElementById("errors");

    var oldMessages = document.querySelectorAll(".error-text");
    for (var i = 0; i < oldMessages.length; i++) {
        oldMessages[i].remove();
    }
    var oldFields = document.querySelectorAll("[aria-invalid]");
    for (var j = 0; j < oldFields.length; j++) {
        oldFields[j].removeAttribute("aria-invalid");
    }

    errorBox.innerHTML = "";

    if (problems.length === 0) {
        errorBox.hidden = true;
        return true;
    }

    errorBox.hidden = false;
    errorBox.innerHTML = "<h2>There is a problem</h2><ul></ul>";
    var errorList = errorBox.querySelector("ul");

    for (var k = 0; k < problems.length; k++) {
        var fieldId = problems[k][0];
        var message = problems[k][1];
        var field = document.getElementById(fieldId);

        var text = document.createElement("span");
        text.className = "error-text";
        text.textContent = message;
        field.parentElement.insertBefore(text, field.parentElement.firstChild);
        field.setAttribute("aria-invalid", "true");

        var item = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + fieldId;
        link.textContent = message;
        link.setAttribute("data-field", fieldId);
        link.addEventListener("click", function (event) {
            event.preventDefault();
            document.getElementById(event.target.getAttribute("data-field")).focus();
        });
        item.appendChild(link);
        errorList.appendChild(item);
    }

    errorBox.focus();
    return false;
}

var searchBox = document.getElementById("service-search");

if (searchBox) {
    var topics = document.querySelectorAll(".topic");
    var searchResult = document.getElementById("search-result");
    var toggleButton = document.getElementById("toggle-topics");

    searchBox.addEventListener("input", function () {
        var searchText = searchBox.value.trim().toLowerCase();
        var totalFound = 0;

        for (var i = 0; i < topics.length; i++) {
            var topic = topics[i];
            var topicName = topic.querySelector("h2").textContent.toLowerCase();
            var services = topic.querySelectorAll(".service");
            var foundInTopic = 0;

            for (var j = 0; j < services.length; j++) {
                var serviceText = topicName + " " + services[j].textContent.toLowerCase();

                if (searchText === "" || serviceText.indexOf(searchText) !== -1) {
                    services[j].hidden = false;
                    foundInTopic = foundInTopic + 1;
                } else {
                    services[j].hidden = true;
                }
            }

            if (foundInTopic === 0) {
                topic.hidden = true;
            } else {
                topic.hidden = false;
            }

            if (searchText !== "" && foundInTopic > 0) {
                topic.open = true;
            } else {
                topic.open = false;
            }

            totalFound = totalFound + foundInTopic;
        }

        if (searchText === "") {
            searchResult.textContent = "";
        } else if (totalFound === 0) {
            searchResult.textContent = "No services found. Try a different word, or contact us for help.";
        } else if (totalFound === 1) {
            searchResult.textContent = "1 service found";
        } else {
            searchResult.textContent = totalFound + " services found";
        }
    });

    toggleButton.addEventListener("click", function () {
        var anyClosed = false;
        for (var i = 0; i < topics.length; i++) {
            if (!topics[i].open) {
                anyClosed = true;
            }
        }

        for (var j = 0; j < topics.length; j++) {
            topics[j].open = anyClosed;
        }

        if (anyClosed) {
            toggleButton.textContent = "Close all topics";
        } else {
            toggleButton.textContent = "Open all topics";
        }
    });

    var wantedTopic = getFromAddress("topic");
    if (wantedTopic) {
        var wantedElement = document.getElementById(wantedTopic);
        if (wantedElement && wantedElement.classList.contains("topic")) {
            wantedElement.open = true;
            wantedElement.scrollIntoView();
        }
    }
}

var calendarDays = document.getElementById("calendar-days");

if (calendarDays) {
    var shownMonth = new Date(upcomingEvents[0].date + "T12:00:00");
    shownMonth.setDate(1);
    var pickedDate = "";

    function drawCalendar() {
        var year = shownMonth.getFullYear();
        var month = shownMonth.getMonth();

        document.getElementById("month-name").textContent = monthNames[month] + " " + year;

        var firstWeekday = new Date(year, month, 1).getDay();
        var emptyCells = firstWeekday - 1;
        if (emptyCells < 0) {
            emptyCells = 6;
        }

        var daysInMonth = new Date(year, month + 1, 0).getDate();
        var html = "<tr>";

        for (var i = 0; i < emptyCells; i++) {
            html = html + "<td></td>";
        }

        for (var day = 1; day <= daysInMonth; day++) {
            var dateText = makeDateText(new Date(year, month, day));

            var eventCount = 0;
            for (var j = 0; j < upcomingEvents.length; j++) {
                if (upcomingEvents[j].date === dateText) {
                    eventCount = eventCount + 1;
                }
            }

            if (eventCount > 0) {
                var label = showDate(dateText) + ", " + eventCount + " event";
                if (eventCount > 1) {
                    label = label + "s";
                }
                html = html + '<td><button type="button" data-date="' + dateText + '" aria-pressed="' + (dateText === pickedDate) + '" aria-label="' + label + '">' + day + "</button></td>";
            } else {
                html = html + "<td><span>" + day + "</span></td>";
            }

            if ((emptyCells + day) % 7 === 0) {
                html = html + "</tr><tr>";
            }
        }

        calendarDays.innerHTML = html + "</tr>";
    }

    function drawEventList() {
        var chosenTopic = document.getElementById("topic-filter").value;
        var html = "";
        var shownCount = 0;

        for (var i = 0; i < upcomingEvents.length; i++) {
            var event = upcomingEvents[i];

            if (chosenTopic !== "" && event.topic !== chosenTopic) {
                continue;
            }
            if (pickedDate !== "" && event.date !== pickedDate) {
                continue;
            }

            shownCount = shownCount + 1;
            html = html + '<article class="event-card">';
            html = html + '<div class="event-date" aria-hidden="true">';
            html = html + '<span class="event-day">' + Number(event.date.substring(8, 10)) + "</span>";
            html = html + '<span class="event-month">' + monthNames[Number(event.date.substring(5, 7)) - 1].substring(0, 3) + "</span>";
            html = html + "</div>";
            html = html + '<div class="event-info">';
            html = html + '<span class="event-meta">' + showDate(event.date) + ", " + event.time + "</span>";
            html = html + "<h3>" + event.title + "</h3>";
            html = html + "<p>" + event.place + ". Free.</p>";
            html = html + '<a class="btn" href="booking.html?event=' + event.id + '">Book<span class="visually-hidden"> ' + event.title + "</span></a>";
            html = html + "</div>";
            html = html + "</article>";
        }

        document.getElementById("event-list").innerHTML = html;

        var status = document.getElementById("event-status");
        if (shownCount === 0) {
            status.textContent = "No events match. Choose another topic or show all dates.";
        } else if (shownCount === 1) {
            status.textContent = "Showing 1 event";
        } else {
            status.textContent = "Showing " + shownCount + " events";
        }
        if (pickedDate !== "" && shownCount > 0) {
            status.textContent = status.textContent + " on " + showDate(pickedDate);
        }

        document.getElementById("clear-date").hidden = (pickedDate === "");
    }

    calendarDays.addEventListener("click", function (event) {
        var button = event.target.closest("button");
        if (!button) {
            return;
        }

        var clickedDate = button.getAttribute("data-date");
        if (pickedDate === clickedDate) {
            pickedDate = "";
        } else {
            pickedDate = clickedDate;
        }

        drawCalendar();
        drawEventList();
        calendarDays.querySelector('[data-date="' + clickedDate + '"]').focus();
    });

    document.getElementById("prev-month").addEventListener("click", function () {
        shownMonth.setMonth(shownMonth.getMonth() - 1);
        drawCalendar();
    });

    document.getElementById("next-month").addEventListener("click", function () {
        shownMonth.setMonth(shownMonth.getMonth() + 1);
        drawCalendar();
    });

    document.getElementById("topic-filter").addEventListener("change", drawEventList);

    document.getElementById("clear-date").addEventListener("click", function () {
        pickedDate = "";
        drawCalendar();
        drawEventList();
        document.getElementById("topic-filter").focus();
    });

    drawCalendar();
    drawEventList();
}

var bookingForm = document.getElementById("booking-form");

if (bookingForm) {
    var steps = document.querySelectorAll(".step");
    var currentStep = 0;

    var eventSelect = document.getElementById("event");
    var backButton = document.getElementById("back-button");
    var nextButton = document.getElementById("next-button");

    for (var i = 0; i < upcomingEvents.length; i++) {
        var text = upcomingEvents[i].title + ", " + showDate(upcomingEvents[i].date) + " at " + upcomingEvents[i].time;
        eventSelect.add(new Option(text, upcomingEvents[i].id));
    }

    var eventFromLink = getFromAddress("event");
    if (eventFromLink) {
        eventSelect.value = eventFromLink;
    }

    function showStep(stepNumber, moveFocus) {
        currentStep = stepNumber;

        for (var i = 0; i < steps.length; i++) {
            steps[i].hidden = (i !== stepNumber);
        }

        document.getElementById("progress").textContent = "Step " + (stepNumber + 1) + " of " + steps.length;
        backButton.hidden = (stepNumber === 0);

        if (stepNumber === steps.length - 1) {
            nextButton.textContent = "Confirm booking";
        } else {
            nextButton.textContent = "Continue";
        }

        showErrors([]);

        if (moveFocus) {
            steps[stepNumber].querySelector("legend").focus();
        }
    }

    function checkStep() {
        var problems = [];

        if (currentStep === 0) {
            if (eventSelect.value === "") {
                problems.push(["event", "Select an event"]);
            }
        }

        if (currentStep === 1) {
            var name = document.getElementById("name").value.trim();
            var email = document.getElementById("email").value.trim();
            var phone = document.getElementById("phone").value.trim();

            if (name === "") {
                problems.push(["name", "Enter your full name"]);
            }

            if (email === "" && phone === "") {
                problems.push(["email", "Enter an email address or a phone number"]);
                problems.push(["phone", "Enter a phone number or an email address"]);
            } else {
                if (email !== "" && !emailLooksOk(email)) {
                    problems.push(["email", "Enter an email address like name@example.com"]);
                }
                if (phone !== "" && countDigits(phone) < 10) {
                    problems.push(["phone", "Enter a full phone number, including the area code"]);
                }
            }
        }

        if (currentStep === 2) {
            if (!document.getElementById("consent").checked) {
                problems.push(["consent", "Tick the box to agree before booking"]);
            }
        }

        return showErrors(problems);
    }

    function getBookingDetails() {
        var email = document.getElementById("email").value.trim();
        var phone = document.getElementById("phone").value.trim();
        var access = document.getElementById("access").value.trim();

        if (email === "") {
            email = "Not given";
        }
        if (phone === "") {
            phone = "Not given";
        }
        if (access === "") {
            access = "None given";
        }

        return [
            ["Event", eventSelect.options[eventSelect.selectedIndex].text],
            ["Places", document.getElementById("places").value],
            ["Name", document.getElementById("name").value.trim()],
            ["Email", email],
            ["Phone", phone],
            ["Access needs", access]
        ];
    }

    bookingForm.addEventListener("submit", function (event) {
        event.preventDefault();

        if (!checkStep()) {
            return;
        }

        if (currentStep < steps.length - 1) {
            if (currentStep === 1) {
                fillSummary(document.getElementById("summary"), getBookingDetails());
            }
            showStep(currentStep + 1, true);
            return;
        }

        sessionStorage.setItem("booking", JSON.stringify(getBookingDetails()));
        window.location.href = "confirmation.html";
    });

    backButton.addEventListener("click", function () {
        showStep(currentStep - 1, true);
    });

    showStep(0, false);
}

var confirmSummary = document.getElementById("confirm-summary");

if (confirmSummary) {
    var savedBooking = sessionStorage.getItem("booking");

    if (savedBooking) {
        fillSummary(confirmSummary, JSON.parse(savedBooking));
    } else {
        confirmSummary.parentElement.innerHTML = '<p>We could not find a booking. <a href="booking.html">Start a booking</a></p>';
    }

    document.getElementById("confirm-heading").focus();
}

var contactForm = document.getElementById("contact-form");

if (contactForm) {
    var about = getFromAddress("about");
    if (about) {
        document.getElementById("contact-message").value = "I would like to know more about " + about + ".";
    }

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        var problems = [];
        var name = document.getElementById("contact-name").value.trim();
        var email = document.getElementById("contact-email").value.trim();
        var message = document.getElementById("contact-message").value.trim();

        if (name === "") {
            problems.push(["contact-name", "Enter your name"]);
        }
        if (!emailLooksOk(email)) {
            problems.push(["contact-email", "Enter an email address like name@example.com"]);
        }
        if (message === "") {
            problems.push(["contact-message", "Enter your message"]);
        }

        if (!showErrors(problems)) {
            return;
        }

        contactForm.reset();
        var sentMessage = document.getElementById("sent-message");
        sentMessage.textContent = "Message complete. This is a prototype, so nothing was actually sent.";
        sentMessage.focus();
    });
}
