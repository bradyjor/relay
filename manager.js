// select all task checkboxes
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll

var tasks = document.querySelectorAll(".task input");
function updateProgress() {
    tasks = document.querySelectorAll(".task input");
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
}

document.getElementById("percentage").textContent = percentage + "%";
document.getElementById ("completed-count").textContent = completed + " of " + tasks.length + " tasks completed";
document.getElementById("remaining-count").textContent = remaining;
document.getElementById ("total-count").textContent = tasks.length;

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


// https://www.w3schools.com/jsref/met_document_createelement.asp
// https://www.w3schools.com/jsref/prop_label_htmlfor.asp
// https://www.w3schools.com/jsref/jsref_tolowercase.asp

// manager task assignment

var assignment = document.getElementById("assignment-form");
var taskName = document.getElementById("task-name");
var team = document.getElementById("team");
var priority = document.getElementById("priority");
var taskList = document.getElementById("task-list");

// save and retrieve assigned tasks
// https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API/Using_the_Web_Storage_API

var assignedTasks = []
var savedTasks = localStorage.getItem("relay-assigned-tasks");

if (savedTasks !== null) {
    assignedTasks = JSON.parse(savedTasks);
}

function assignTask(event) {
    event.preventDefault();

    if (taskName.value.trim() === "") {
        return;
    }

    var newTask = {
        // https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Date/now
        id: "assigned-task" + Date.now(),
        name: taskName.value,
        team: team.value,
        priority: priority.value
    };

    assignedTasks.push(newTask);

    localStorage.setItem("relay-assigned-tasks", JSON.stringify(assignedTasks));

    createTask(newTask.name, newTask.team, newTask.priority, newTask.id);

    updateProgress();
    taskName.value = "";
}

function createTask(name, assignedTeam, assignedPriority, id) {


    // create new task card
    var card = document.createElement("div");
    card.classList.add("task");

    // create checkbox
    var checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.id = id;
    checkbox.checked = (localStorage.getItem("relay-manager-" + id) === "true");

    //create task details
    var details = document.createElement("div");
    details.classList.add("details");

var label = document.createElement("label");
label.htmlFor = checkbox.id;
label.textContent = name;

// creat priority levbal

var level = document.createElement("p");
level.classList.add(assignedPriority.toLowerCase());
level.textContent = assignedPriority + " priority";

// display assigned department
var department = document.createElement("p");
department.textContent = assignedTeam;

// create task status
var taskStatus = document.createElement("p");
taskStatus.classList.add("status");
taskStatus.textContent = "To do";

// create delete button
var deleteButton = document.createElement("button");
deleteButton.type = "button";
deleteButton.textContent = "Delete";
deleteButton.classList.add("delete-button");

deleteButton.addEventListener("click", function() {
    deleteTask(id, card);
});

// assemble the task card
// https://www.w3schools.com/jsref/met_node_appendchild.asp

details.appendChild(label);
details.appendChild(level);
details.appendChild(department);

card.appendChild(checkbox);
card.appendChild(details);
card.appendChild(taskStatus);
card.appendChild(deleteButton);

taskList.appendChild(card);

checkbox.addEventListener("change", updateProgress);
}

assignment.addEventListener("submit", assignTask);

// delete assigned task
function deleteTask(id, card) {

    // https://www.w3schools.com/jsref/jsref_splice.asp
    for (var i = 0; i < assignedTasks.length; i++) {
        if (assignedTasks[i].id === id) {
            assignedTasks.splice(i, 1);
            break
        }
    }

    localStorage.setItem("relay-assigned-tasks", JSON.stringify(assignedTasks));

    localStorage.removeItem("relay-manager-" + id);
    localStorage.removeItem("relay-" + id);
    
    // https://www.w3schools.com/jsref/met_node_removechild.asp
    taskList.removeChild(card);

    updateProgress();
}

//Restore saved tasks

for (var i = 0; i < assignedTasks.length; i++) {
    createTask(
        assignedTasks[i].name,
        assignedTasks[i].team,
        assignedTasks[i].priority,
        assignedTasks[i].id
    );
}

updateProgress();