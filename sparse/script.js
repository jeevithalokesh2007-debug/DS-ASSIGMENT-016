
let rows = 3;
let cols = 3;
let matrix = [];

// Create matrix
function createMatrix() {

    rows = Number(document.getElementById("rows").value);
    cols = Number(document.getElementById("cols").value);

    if (
        !Number.isInteger(rows) ||
        !Number.isInteger(cols) ||
        rows < 1 || rows > 5 ||
        cols < 1 || cols > 5
    ) {
        message("Enter dimensions between 1 and 5!", true);
        return;
    }

    matrix = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    message("Matrix created successfully!");
    display();
}

// Count non-zero elements
function countNonZero() {

    let count = 0;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {

            if (matrix[i][j] !== 0) {
                count++;
            }
        }
    }

    return count;
}

// Insert or update element
function insertElement() {

    let r = Number(document.getElementById("row").value);
    let c = Number(document.getElementById("col").value);
    let v = Number(document.getElementById("value").value);

    if (
        document.getElementById("row").value === "" ||
        document.getElementById("col").value === "" ||
        document.getElementById("value").value === ""
    ) {
        message("Enter all three values!", true);
        return;
    }

    if (
        !Number.isInteger(r) ||
        !Number.isInteger(c) ||
        r < 0 || r >= rows ||
        c < 0 || c >= cols
    ) {
        message("Invalid row or column!", true);
        return;
    }

    if (v !== 0 && matrix[r][c] === 0 &&
        countNonZero() >= 5) {
        message("Maximum 5 non-zero elements allowed!", true);
        return;
    }

    matrix[r][c] = v;

    message("Element inserted/updated successfully!");
    display();
}

// Delete element
function deleteElement() {

    let r = Number(document.getElementById("row").value);
    let c = Number(document.getElementById("col").value);

    if (
        document.getElementById("row").value === "" ||
        document.getElementById("col").value === ""
    ) {
        message("Enter row and column!", true);
        return;
    }

    if (
        !Number.isInteger(r) ||
        !Number.isInteger(c) ||
        r < 0 || r >= rows ||
        c < 0 || c >= cols
    ) {
        message("Invalid position!", true);
        return;
    }

    if (matrix[r][c] === 0) {
        message("Element not found!", true);
        return;
    }

    matrix[r][c] = 0;

    message("Element deleted successfully!");
    display();
}

// Display original matrix
function display() {

    let html = "<table>";

    for (let i = 0; i < rows; i++) {

        html += "<tr>";

        for (let j = 0; j < cols; j++) {
            html += `<td>${matrix[i][j]}</td>`;
        }

        html += "</tr>";
    }

    html += "</table>";

    document.getElementById("matrix").innerHTML = html;

    displayTriplet();
}

// Display triplet representation
function displayTriplet() {

    let html = `
        <table>
        <tr>
            <th>Row</th>
            <th>Column</th>
            <th>Value</th>
        </tr>
    `;

    let count = 0;

    for (let i = 0; i < rows; i++) {

        for (let j = 0; j < cols; j++) {

            if (matrix[i][j] !== 0) {

                html += `
                    <tr>
                        <td>${i}</td>
                        <td>${j}</td>
                        <td>${matrix[i][j]}</td>
                    </tr>
                `;

                count++;
            }
        }
    }

    html += "</table>";

    if (count === 0) {
        html = "<p>No non-zero elements.</p>";
    }

    document.getElementById("triplet").innerHTML = html;
}

// Reset matrix
function resetMatrix() {

    matrix = Array.from(
        { length: rows },
        () => Array(cols).fill(0)
    );

    message("Matrix reset successfully!");
    display();
}

// Display messages
function message(text, error = false) {

    let element = document.getElementById("message");

    element.innerText = text;
    element.style.color = error ? "red" : "green";
}

// Initial matrix
createMatrix();
