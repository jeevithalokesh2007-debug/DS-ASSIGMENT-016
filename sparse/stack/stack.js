const MAX = 5;

let stack = [];

const input = document.getElementById("elementInput");
const container = document.getElementById("stackContainer");
const message = document.getElementById("message");
const explanation = document.getElementById("explanation");

// Display stack elements
function displayStack() {
    container.innerHTML = "";

    stack.forEach((element, index) => {
        const box = document.createElement("div");

        box.className = "stack-item";

        if (index === stack.length - 1) {
            box.classList.add("top");
        }

        box.textContent = element;
        container.appendChild(box);
    });

    document.getElementById("topValue").textContent =
        stack.length - 1;

    document.getElementById("countValue").textContent =
        stack.length + " / " + MAX;
}

// Push operation
function push() {
    const value = input.value.trim();

    if (value === "") {
        message.textContent = "Please enter an element!";
        return;
    }

    if (stack.length === MAX) {
        message.textContent = "OVERFLOW! Stack is full.";

        explanation.textContent =
            "Push is not possible because the stack has reached its maximum capacity.";

        return;
    }

    stack.push(Number(value));

    message.textContent =
        value + " inserted successfully at the TOP.";

    explanation.textContent =
        "Push: Element " + value +
        " is inserted at the TOP of the stack.";

    input.value = "";
    displayStack();
}

// Pop operation
function pop() {
    if (stack.length === 0) {
        message.textContent = "UNDERFLOW! Stack is empty.";

        explanation.textContent =
            "Pop is not possible because the stack contains no elements.";

        return;
    }

    const removed = stack.pop();

    message.textContent =
        removed + " removed from the TOP.";

    explanation.textContent =
        "Pop: Element " + removed +
        " is removed from the TOP of the stack.";

    displayStack();
}

// Peek operation
function peek() {
    if (stack.length === 0) {
        message.textContent = "Stack is empty. Nothing to peek.";
        explanation.textContent = "No TOP element is available.";
        return;
    }

    message.textContent =
        "Top element is: " + stack[stack.length - 1];

    explanation.textContent =
        "Peek displays the TOP element without deleting it.";
}

// Display operation
function showStack() {
    if (stack.length === 0) {
        message.textContent = "Stack is empty.";
    } else {
        message.textContent =
            "Stack elements (TOP to BOTTOM): " +
            [...stack].reverse().join(" → ");
    }

    explanation.textContent =
        "Display shows all elements from TOP to BOTTOM.";
}

// Reset operation
function resetStack() {
    stack = [];

    displayStack();

    message.textContent = "Stack has been reset.";

    explanation.textContent =
        "All elements have been removed. Stack is empty.";
}

// Button events
document.getElementById("pushBtn")
    .addEventListener("click", push);

document.getElementById("popBtn")
    .addEventListener("click", pop);

document.getElementById("peekBtn")
    .addEventListener("click", peek);

document.getElementById("displayBtn")
    .addEventListener("click", showStack);

document.getElementById("resetBtn")
    .addEventListener("click", resetStack);

// Initial display
displayStack();