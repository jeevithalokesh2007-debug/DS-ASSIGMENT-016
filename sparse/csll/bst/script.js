
let root = null;
let size = 0;

class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
    }
}

// Insert a node
function insertNode() {
    const value = getValue();
    if (value === null) return;

    if (size >= 5) {
        showMessage("Maximum 5 nodes allowed!");
        return;
    }

    if (contains(root, value)) {
        showMessage("Duplicate values are not allowed!");
        return;
    }

    root = insert(root, value);
    size++;

    drawTree();
    showMessage(value + " inserted successfully.");
}

function insert(node, value) {
    if (node === null) {
        return new Node(value);
    }

    if (value < node.data) {
        node.left = insert(node.left, value);
    } else {
        node.right = insert(node.right, value);
    }

    return node;
}

// Search a node
function searchNode() {
    const value = getValue();
    if (value === null) return;

    let current = root;

    while (current !== null) {
        if (current.data === value) {
            drawTree(value);
            showMessage(value + " found in BST!");
            return;
        }

        current = value < current.data
            ? current.left
            : current.right;
    }

    drawTree();
    showMessage(value + " not found!");
}

// Delete a node
function deleteNode() {
    const value = getValue();
    if (value === null) return;

    if (!contains(root, value)) {
        showMessage(value + " not found!");
        return;
    }

    root = remove(root, value);
    size--;

    drawTree();
    showMessage(value + " deleted successfully.");
}

function remove(node, value) {
    if (node === null) return null;

    if (value < node.data) {
        node.left = remove(node.left, value);
    } else if (value > node.data) {
        node.right = remove(node.right, value);
    } else {
        // No left child
        if (node.left === null) return node.right;

        // No right child
        if (node.right === null) return node.left;

        // Two children: find inorder successor
        let successor = node.right;

        while (successor.left !== null) {
            successor = successor.left;
        }

        node.data = successor.data;
        node.right = remove(node.right, successor.data);
    }

    return node;
}

// Check whether value exists
function contains(node, value) {
    while (node !== null) {
        if (node.data === value) return true;

        node = value < node.data
            ? node.left
            : node.right;
    }

    return false;
}

// Draw the tree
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
    showMessage("Tree reset successfully.");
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

// Display message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Initial display
drawTree();
