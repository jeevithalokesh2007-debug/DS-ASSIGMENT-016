
let root = null;
let size = 0;
const MAX = 5;

// AVL Tree Node
class Node {
    constructor(data) {
        this.data = data;
        this.left = null;
        this.right = null;
        this.height = 1;
    }
}

// Get height
function height(node) {
    return node ? node.height : 0;
}

// Get balance factor
function getBalance(node) {
    return node ? height(node.left) - height(node.right) : 0;
}

// Update height
function updateHeight(node) {
    node.height = 1 + Math.max(
        height(node.left),
        height(node.right)
    );
}

// Right Rotation (LL case)
function rightRotate(y) {
    let x = y.left;
    let T2 = x.right;

    x.right = y;
    y.left = T2;

    updateHeight(y);
    updateHeight(x);

    return x;
}

// Left Rotation (RR case)
function leftRotate(x) {
    let y = x.right;
    let T2 = y.left;

    y.left = x;
    x.right = T2;

    updateHeight(x);
    updateHeight(y);

    return y;
}

// Insert node
function insert(node, value) {
    if (node === null) {
        return new Node(value);
    }

    if (value < node.data) {
        node.left = insert(node.left, value);
    } else if (value > node.data) {
        node.right = insert(node.right, value);
    } else {
        return node;
    }

    updateHeight(node);

    let balance = getBalance(node);

    // LL Case
    if (balance > 1 && value < node.left.data) {
        return rightRotate(node);
    }

    // RR Case
    if (balance < -1 && value > node.right.data) {
        return leftRotate(node);
    }

    // LR Case
    if (balance > 1 && value > node.left.data) {
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }

    // RL Case
    if (balance < -1 && value < node.right.data) {
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }

    return node;
}

// Insert button
function insertNode() {
    let value = getValue();
    if (value === null) return;

    if (size >= MAX) {
        showMessage("Maximum 5 nodes allowed!");
        return;
    }

    if (contains(root, value)) {
        showMessage("Duplicate values are not allowed!");
        return;
    }

    root = insert(root, value);
    size++;

    document.getElementById("value").value = "";

    drawTree();
    showMessage(value + " inserted and AVL tree balanced!");
}

// Find minimum node
function minValueNode(node) {
    let current = node;

    while (current.left !== null) {
        current = current.left;
    }

    return current;
}

// Delete node
function remove(node, value) {
    if (node === null) return null;

    if (value < node.data) {
        node.left = remove(node.left, value);
    } else if (value > node.data) {
        node.right = remove(node.right, value);
    } else {
        // No child or one child
        if (node.left === null || node.right === null) {
            let child = node.left || node.right;

            if (child === null) {
                node = null;
            } else {
                node = child;
            }
        } else {
            // Two children
            let successor = minValueNode(node.right);

            node.data = successor.data;

            node.right = remove(
                node.right,
                successor.data
            );
        }
    }

    if (node === null) return null;

    updateHeight(node);

    let balance = getBalance(node);

    // LL Case
    if (balance > 1 && getBalance(node.left) >= 0) {
        return rightRotate(node);
    }

    // LR Case
    if (balance > 1 && getBalance(node.left) < 0) {
        node.left = leftRotate(node.left);
        return rightRotate(node);
    }

    // RR Case
    if (balance < -1 && getBalance(node.right) <= 0) {
        return leftRotate(node);
    }

    // RL Case
    if (balance < -1 && getBalance(node.right) > 0) {
        node.right = rightRotate(node.right);
        return leftRotate(node);
    }

    return node;
}

// Delete button
function deleteNode() {
    let value = getValue();
    if (value === null) return;

    if (!contains(root, value)) {
        showMessage(value + " not found!");
        return;
    }

    root = remove(root, value);
    size--;

    drawTree();
    showMessage(value + " deleted and AVL tree balanced!");
}

// Search node
function searchNode() {
    let value = getValue();
    if (value === null) return;

    let current = root;

    while (current !== null) {
        if (current.data === value) {
            drawTree(value);
            showMessage(value + " found in AVL Tree!");
            return;
        }

        current = value < current.data
            ? current.left
            : current.right;
    }

    drawTree();
    showMessage(value + " not found!");
}

// Check duplicate or existing value
function contains(node, value) {
    while (node !== null) {
        if (value === node.data) return true;

        node = value < node.data
            ? node.left
            : node.right;
    }

    return false;
}

// Draw AVL Tree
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

    circle.innerHTML =
        node.data + "<small>H:" + node.height +
        " BF:" + getBalance(node) + "</small>";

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
    showMessage("AVL Tree reset successfully!");
}

// Get input
function getValue() {
    const input = document.getElementById("value");
    const value = input.value.trim();

    if (value === "" || !Number.isSafeInteger(Number(value))) {
        showMessage("Please enter a valid integer!");
        return null;
    }

    return Number(value);
}

// Message
function showMessage(message) {
    document.getElementById("message").textContent = message;
}

// Initial display
drawTree();
