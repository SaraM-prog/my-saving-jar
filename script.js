alert("JavaScript is working!");

let buttons = document.querySelectorAll(".amounts button");

let selected = JSON.parse(localStorage.getItem("selectedButtons")) || [];

let saved = 0;

function updateDisplay() {

    saved = 0;

    buttons.forEach(function(button, index) {

        if (selected.includes(index)) {
            button.disabled = true;
            saved += Number(button.textContent);
        } else {
            button.disabled = false;
        }

    });

    document.getElementById("saved").textContent =
        "Saved: " + saved + " OMR";

    document.getElementById("remaining").textContent =
        "Remaining: " + (100 - saved) + " OMR";
}

buttons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        selected.push(index);

        localStorage.setItem("selectedButtons", JSON.stringify(selected));

        updateDisplay();

    });

});

document.getElementById("undo").addEventListener("click", function() {

    if (selected.length > 0) {

        selected.pop();

        localStorage.setItem("selectedButtons", JSON.stringify(selected));

        updateDisplay();
    }

});

updateDisplay();