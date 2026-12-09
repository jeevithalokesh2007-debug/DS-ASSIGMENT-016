
let root = null;
let size = 0;
const MAX = 5;

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Get input value
function getValue() {
    const input = document.getElementById("value");
    const value = input.value.trim();

    if (value === "" || !Number.isSafeInteger(Number(value))) {
        showMessage("Please enter a valid integer!");
        return null;
    }

    return Number(value);
}

// Insert node using level-order insertion
function insertNode() {
    const value = getValue();
    if (value === null) return;

    if (size >= MAX) {
        showMessage("Maximum 5 nodes allowed!");
        return;
    }

    const newNode = new Node(value);

    if (root === null) {
        root = newNode;
    } else {
        let queue = [root];

        while (queue.length > 0) {
            let current = queue.shift();

            if (current.left === null) {
                current.left = newNode;
                break;
            }

            if (current.right === null) {
                current.right = newNode;
                break;
            }

            queue.push(current.left);
            queue.push(current.right);
        }
    }

    size++;
    document.getElementById("value").value = "";

    drawTree();
    showMessage(value + " inserted successfully!");
}

// Search node using level-order traversal
function searchNode() {
    const value = getValue();
    if (value === null) return;

    if (root === null) {
        showMessage("Tree is empty!");
        return;
    }

    let queue = [root];

    while (queue.length > 0) {
        let current = queue.shift();

        if (current.data === value) {
            drawTree(value);
            showMessage(value + " found in Binary Tree!");
            return;
        }

        if (current.left) queue.push(current.left);
        if (current.right) queue.push(current.right);
    }

    drawTree();
    showMessage(value + " not found!");
}

// Delete node using deepest-rightmost replacement
function deleteNode() {
    const value = getValue();
    if (value === null) return;

    if (root === null) {
        showMessage("Tree is empty!");
        return;
    }

    if (root.left === null && root.right === null) {
        if (root.data === value) {
            root = null;
            size--;
            drawTree();
            showMessage(value + " deleted successfully!");
        } else {
            showMessage(value + " not found!");
        }
        return;
    }

    let queue = [root];
    let target = null;
    let deepest = null;
    let parentOfDeepest = null;

    while (queue.length > 0) {
        let current = queue.shift();

        if (current.data === value && target === null) {
            target = current;
        }

        if (current.left) {
            parentOfDeepest = current;
            deepest = current.left;
            queue.push(current.left);
        }

        if (current.right) {
            parentOfDeepest = current;
            deepest = current.right;
            queue.push(current.right);
        }
    }

    if (target === null) {
        showMessage(value + " not found!");
        return;
    }

    target.data = deepest.data;

    if (parentOfDeepest.right === deepest) {
        parentOfDeepest.right = null;
    } else {
        parentOfDeepest.left = null;
    }

    size--;
    drawTree();
    showMessage(value + " deleted successfully!");
}

// Draw Binary Tree
function drawTree(highlight = null) {
    const container = document.getElementById("tree");
    container.innerHTML = "";

    if (root === null) {
        container.innerHTML = "<p>Tree is empty</p>";
    } else {
        const wrapper = document.createElement("div");
        wrapper.className = "tree";
        wrapper.appendChild(createTree(root, highlight));
        container.appendChild(wrapper);
    }

    document.getElementById("count").textContent =
        "Total Nodes: " + size;
}

// Create tree visualization
function createTree(node, highlight) {
    const ul = document.createElement("ul");
    const li = document.createElement("li");

    const circle = document.createElement("span");
    circle.className = "node";

    if (node.data === highlight) {
        circle.classList.add("highlight");
    }

    circle.textContent = node.data;
    li.appendChild(circle);

    if (node.left || node.right) {
        const children = document.createElement("ul");

        if (node.left) {
            children.appendChild(createTree(node.left, highlight));
        }

        if (node.right) {
            children.appendChild(createTree(node.right, highlight));
        }

        li.appendChild(children);
    }

    ul.appendChild(li);
    return ul;
}

// Reset tree
function resetTree() {
    root = null;
    size = 0;

    drawTree();
    showMessage("Binary Tree reset successfully!");
}

// Display message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Initial display
drawTree();
