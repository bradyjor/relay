// select all task checkboxes
// https://developer.mozilla.org/en-US/docs/Web/API/Document/querySelectorAll

var tasks = document.querySelectorAll(".task input");
function updateProgress() {
    var completed = 0;

for (var i = 0; i < tasks.length; i++) {
    if (tasks[i].checked) {
        completed = completed + 1;
    }
}

var remaining = tasks.length - completed;

// Round percentage to whole number
// https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Math/round

var percentage = Math.round(completed / tasks.length * 100);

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

for (var i = 0; i < tasks.length; i++) {
    tasks[i].addEventListener("change", updateProgress);
}

updateProgress();