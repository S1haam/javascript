// 1. ONCLICK EVENT
// This event runs when the user clicks a button.
const clickButton = document.getElementById("clickBtn");
clickButton.onclick = function () {
  document.getElementById("output").innerHTML = "Button was clicked.";
};

// 2. MOUSE EVENTS
// These include onmouseover, onmouseout, onmousedown, onmouseup, and onmousemove.
// Example: change text when mouse goes over or leaves the button.
clickButton.onmouseover = function () {
  document.getElementById("output").innerHTML = "Mouse is over the button.";
};
clickButton.onmouseout = function () {
  document.getElementById("output").innerHTML = "Mouse has left the button.";
};

// 3. KEYBOARD EVENTS
// onkeydown = when key is pressed down
// onkeyup = when key is released
const keyInput = document.getElementById("keyInput");
keyInput.onkeydown = function (event) {
  document.getElementById("output").innerHTML = "Key pressed: " + event.key;
};
keyInput.onkeyup = function (event) {
  document.getElementById("output").innerHTML = "Key released: " + event.key;
};

// 4. FOCUS AND BLUR EVENTS
// onfocus happens when input gains focus (clicked in)
// onblur happens when it loses focus (clicked out)
const focusInput = document.getElementById("focusInput");
focusInput.onfocus = function () {
  document.body.style.backgroundColor = "lightyellow";
  document.getElementById("output").innerHTML = "Input is focused.";
};
focusInput.onblur = function () {
  document.body.style.backgroundColor = "white";
  document.getElementById("output").innerHTML = "Input lost focus.";
};

// 5. CHANGE EVENT
// onChange fires when a user changes a value in a dropdown or input field.
const colorSelect = document.getElementById("colorSelect");
colorSelect.onchange = function () {
  const chosenColor = colorSelect.value;
  if (chosenColor) {
    document.body.style.backgroundColor = chosenColor;
    document.getElementById("output").innerHTML =
      "Background changed to " + chosenColor + ".";
  }
};

// 6. FORM EVENTS
// onsubmit runs when the form is submitted
// onreset runs when the form is reset
const exampleForm = document.getElementById("exampleForm");
exampleForm.onsubmit = function (event) {
  event.preventDefault(); // prevents form from refreshing the page
  document.getElementById("output").innerHTML = "Form submitted successfully.";
};
exampleForm.onreset = function () {
  document.getElementById("output").innerHTML = "Form has been reset.";
};

// 7. TIMING EVENTS (Timers)
// setTimeout() runs code once after a certain time (in milliseconds)
// setInterval() runs repeatedly after a fixed time interval
setTimeout(function () {
  document.getElementById("output").innerHTML =
    "This message appeared 3 seconds after page load.";
}, 3000);

// Example of setInterval() repeating every 5 seconds
// This can be commented out if it becomes distracting.
/*
let counter = 0;
const interval = setInterval(function() {
  counter++;
  document.getElementById("output").innerHTML = "Interval message number: " + counter;
  if (counter === 3) {
    clearInterval(interval); // stops after 3 repetitions
  }
}, 5000);
*/

// 8. ADDING EVENT LISTENERS USING addEventListener()
// This method is preferred in modern JavaScript.
// It allows multiple events to be attached to one element.
clickButton.addEventListener("dblclick", function () {
  document.getElementById("output").innerHTML = "Button was double-clicked.";
});

// Example of removing an event listener (not required to run, for reference)
// function showMessage() {
//   document.getElementById("output").innerHTML = "Temporary listener triggered.";
// }
// clickButton.addEventListener("click", showMessage);
// clickButton.removeEventListener("click", showMessage);

// 9. OTHER EVENT TYPES (for reference only, not running here)
// window.onload = function() { alert("Page has loaded."); }
// window.onresize = function() { console.log("Window was resized."); }
// window.onunload = function() { console.log("Leaving the page."); }
