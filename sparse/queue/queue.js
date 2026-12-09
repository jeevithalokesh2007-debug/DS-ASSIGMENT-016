const MAX = 5;

let queue = [];

const input = document.getElementById("elementInput");
const container = document.getElementById("queueContainer");
const message = document.getElementById("message");
const explanation = document.getElementById("explanation");

// Update the visual queue
function displayQueue() {
    container.innerHTML = "";

    queue.forEach((element, index) => {
        const box = document.createElement("div");

        box.className = "queue-item";

        if (index === 0) {
            box.classList.add("front");
        }

        box.textContent = element;
        container.appendChild(box);
    });

    document.getElementById("frontValue").textContent =
        queue.length === 0 ? -1 : 0;

    document.getElementById("rearValue").textContent =
        queue.length === 0 ? -1 : queue.length - 1;

    document.getElementById("countValue").textContent =
        queue.length + " / " + MAX;
}

// Enqueue operation
function enqueue() {
    const value = input.value.trim();

    if (value === "") {
        message.textContent = "Please enter an element!";
        return;
    }

    if (queue.length === MAX) {
        message.textContent = "OVERFLOW! Queue is full.";
        explanation.textContent =
            "Insertion is not possible because the queue has reached its maximum capacity.";
        return;
    }

    queue.push(Number(value));

    message.textContent =
        value + " inserted successfully at the REAR.";

    explanation.textContent =
        "Enqueue: Element " + value +
        " is added at the REAR of the queue.";

    input.value = "";
    displayQueue();
}

// Dequeue operation
function dequeue() {
    if (queue.length === 0) {
        message.textContent = "UNDERFLOW! Queue is empty.";
        explanation.textContent =
            "Deletion is not possible because there are no elements in the queue.";
        return;
    }

    const removed = queue.shift();

    message.textContent =
        removed + " deleted from the FRONT.";

    explanation.textContent =
        "Dequeue: Element " + removed +
        " is removed from the FRONT of the queue.";

    displayQueue();
}

// Peek operation
function peek() {
    if (queue.length === 0) {
        message.textContent = "Queue is empty. Nothing to peek.";
        explanation.textContent = "No front element is available.";
        return;
    }

    message.textContent =
        "Front element is: " + queue[0];

    explanation.textContent =
        "Peek displays the FRONT element without deleting it.";
}

// Display operation
function showQueue() {
    if (queue.length === 0) {
        message.textContent = "Queue is empty.";
    } else {
        message.textContent =
            "Queue elements (FRONT to REAR): " +
            queue.join(" → ");
    }

    explanation.textContent =
        "Display shows all elements from FRONT to REAR.";
}

// Reset operation
function resetQueue() {
    queue = [];

    displayQueue();

    message.textContent = "Queue has been reset.";

    explanation.textContent =
        "All elements have been removed. Queue is empty.";
}

// Button events
document.getElementById("enqueueBtn")
    .addEventListener("click", enqueue);

document.getElementById("dequeueBtn")
    .addEventListener("click", dequeue);

document.getElementById("peekBtn")
    .addEventListener("click", peek);

document.getElementById("displayBtn")
    .addEventListener("click", showQueue);

document.getElementById("resetBtn")
    .addEventListener("click", resetQueue);

// Initial display
displayQueue();