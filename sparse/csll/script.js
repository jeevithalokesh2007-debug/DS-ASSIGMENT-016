
const MAX = 5;

let head = null;
let size = 0;

class Node {
    constructor(data) {
        this.data = data;
        this.next = null;
    }
}

function getValue() {
    const value = document.getElementById("value").value;

    if (value.trim() === "") {
        throw new Error("Please enter a value.");
    }

    const number = Number(value);

    if (!Number.isInteger(number)) {
        throw new Error("Enter a whole number.");
    }

    return number;
}

function insertBeginning() {
    try {
        const value = getValue();

        if (size >= MAX) {
            throw new Error("Maximum 5 nodes allowed.");
        }

        const newNode = new Node(value);

        if (head === null) {
            head = newNode;
            newNode.next = head;
        } else {
            let temp = head;

            while (temp.next !== head) {
                temp = temp.next;
            }

            newNode.next = head;
            temp.next = newNode;
            head = newNode;
        }

        size++;
        drawList();
        showMessage("Inserted at beginning.");
    } catch (error) {
        showMessage(error.message);
    }
}

function insertEnd() {
    try {
        const value = getValue();

        if (size >= MAX) {
            throw new Error("Maximum 5 nodes allowed.");
        }

        const newNode = new Node(value);

        if (head === null) {
            head = newNode;
            newNode.next = head;
        } else {
            let temp = head;

            while (temp.next !== head) {
                temp = temp.next;
            }

            temp.next = newNode;
            newNode.next = head;
        }

        size++;
        drawList();
        showMessage("Inserted at end.");
    } catch (error) {
        showMessage(error.message);
    }
}

function deleteBeginning() {
    if (head === null) {
        showMessage("List is empty.");
        return;
    }

    if (head.next === head) {
        head = null;
    } else {
        let temp = head;

        while (temp.next !== head) {
            temp = temp.next;
        }

        head = head.next;
        temp.next = head;
    }

    size--;
    drawList();
    showMessage("First node deleted.");
}

function deleteValue() {
    try {
        const value = getValue();

        if (head === null) {
            throw new Error("List is empty.");
        }

        let current = head;
        let previous = null;
        let found = false;

        do {
            if (current.data === value) {
                found = true;
                break;
            }

            previous = current;
            current = current.next;

        } while (current !== head);

        if (!found) {
            throw new Error("Value not found.");
        }

        if (current === head) {
            deleteBeginning();
            return;
        }

        previous.next = current.next;

        size--;
        drawList();
        showMessage("Deleted value: " + value);

    } catch (error) {
        showMessage(error.message);
    }
}

function displayList() {
    if (head === null) {
        showMessage("List is empty.");
        return;
    }

    let result = [];
    let temp = head;

    do {
        result.push(temp.data);
        temp = temp.next;
    } while (temp !== head);

    showMessage(
        "Traversal: " + result.join(" → ") + " → HEAD"
    );
}

function drawList() {
    const visual = document.getElementById("visual");

    if (head === null) {
        visual.innerHTML = "List is empty";
    } else {
        let html = "";
        let temp = head;

        do {
            html += `<span class="node">${temp.data}</span>`;
            html += `<span class="arrow">→</span>`;

            temp = temp.next;

        } while (temp !== head);

        html += `<span class="node">HEAD</span>`;

        visual.innerHTML = html;
    }

    document.getElementById("count").textContent =
        `Nodes: ${size} / ${MAX}`;
}

function resetList() {
    head = null;
    size = 0;

    drawList();
    showMessage("Circular linked list reset.");
}

function showMessage(message) {
    document.getElementById("message").textContent = message;
}

drawList();
