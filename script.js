// retrieve tasks assigned by manager
// https://www.w3schools.com/js/js_api_web_storage.asp

var taskList = document.getElementById("tasks");
var assignedTasks = [];
var savedTasks = localStorage.getItem("relay-assigned-tasks");

if (savedTasks !== null) {
    assignedTasks = JSON.parse(savedTasks);
}



// select all task checkboxes
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll

var tasks = document.querySelectorAll(".task input");
function updateProgress() {
    var completed = 0;

// select task status labels and cards
var statuses = document.querySelectorAll(".task .status");
var cards = document.querySelectorAll(".task");

// https://developer.mozilla.org/en-US/docs/Web/API/Element/classList

for (var i = 0; i < tasks.length; i++) {

// save task progress (local storage)
// https://www.w3schools.com/js/js_api_web_storage.asp

localStorage.setItem("relay-manager-" + tasks[i].id, tasks[i].checked);
    if (tasks[i].checked) {
        completed = completed + 1; 
        statuses[i].textContent = "Completed";
        cards[i].classList.add("completed");
    }
    else {
        statuses[i].textContent = "To do";
        cards[i].classList.remove("completed");
    }
}

// Display empty state when there aren't tasks
//https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/hidden

var emptyState = document.getElementById("empty-state");

if (document.querySelectorAll(".task").length === 0) {
    emptyState.hidden = false;
}
else {
    emptyState.hidden = true;
}

var remaining = tasks.length - completed;

// Round percentage to whole number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round

var percentage = 0;

if (tasks.length > 0) {
    percentage = Math.round(completed / tasks.length * 100);

document.getElementById("percentage").textContent = percentage + "%";
document.getElementById ("completed-count").textContent = completed + " of " + tasks.length + " tasks completed";
document.getElementById ("remaining-count").textContent = remaining;

// update circular indicator task progres
// https://www.w3schools.com/js/js_htmldom_css.asp
// https://www.w3schools.com/css/css3_gradients_conic.asp

document.querySelector(".circle").style.background = 
    "conic-gradient(#202125 0% " + percentage + "%, #BBD464 " + percentage + "% 100%)";
}

// update progress whenever a checkbox changes 
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLElement/change_event
// https://developer.mozilla.org/en-US/docs/Web/API/EventTarget/addEventListener

// retrieve saved task progress
// https://www.w3schools.com/js/js_api_web_storage.asp 

for (var i = 0; i < tasks.length; i++) {
    var saved = localStorage.getItem("relay-manager-" + tasks[i].id);

    if (saved !== null) {
        tasks[i].checked = (saved === "true");
    }

    tasks[i].addEventListener("change", updateProgress);
}

updateProgress();

//shift handoff form

var form = document.getElementById("handoff-form");
var notes = document.getElementById("notes");
var latest = document.getElementById("latest-note");

// prevenet form from refreshing page
// https://developer.mozilla.org/en-US/docs/Web/API/Event/preventDefault
// https://www.w3schools.com/jsref/jsref_trim_string.asp

function submitHandoff(event) {
    event.preventDefault();

    if (notes.value.trim() !== "") {
        latest.textContent = notes.value;

        // save latest handoff
        // https://www.w3schools.com/js/js_api_web_storage.asp
        localStorage.setItem("relay-handoff", notes.value);

        notes.value = "";
    }
}

// external event listener
// https://developer.mozilla.org/en-US/docs/Web/API/HTMLFormElement/submit_event

form.addEventListener("submit", submitHandoff);

// retrieve saved handoff
var savedNote = localStorage.getItem("relay-handoff");

if (savedNote !== null) {
    latest.textContent = savedNote;
}
else {
    latest.textContent = "No handoff submitted yet.";
}

var percentage = 0;

if (tasks.length > 0) {
    percentage = Math.round(completed / tasks.length * 100);
}