const rodElements = {
    A: document.getElementById("rodA"),
    B: document.getElementById("rodB"),
    C: document.getElementById("rodC")
};

const diskCount = document.getElementById("diskCount");
const speed = document.getElementById("speed");

let moves = [];
let history = [];
let currentStep = 0;
let timer = null;
let isPaused = false;

const colors = [
    "#ff5c7a",
    "#ffad42",
    "#39c9b0",
    "#4d9fff",
    "#a78bfa",
    "#ed76df"
];

// Recursive Tower of Hanoi algorithm
function solveHanoi(n, source, auxiliary, destination) {
    if (n === 1) {
        moves.push({
            disk: 1,
            from: source,
            to: destination
        });
        return;
    }

    solveHanoi(n - 1, source, destination, auxiliary);

    moves.push({
        disk: n,
        from: source,
        to: destination
    });

    solveHanoi(n - 1, auxiliary, source, destination);
}

// Prepare all possible moves and states
function prepareAnimation() {
    clearInterval(timer);
    timer = null;
    isPaused = false;

    const n = Number(diskCount.value);

    moves = [];
    history = [];
    currentStep = 0;

    solveHanoi(n, "A", "B", "C");

    const initial = {
        A: [],
        B: [],
        C: []
    };

    // Store disks from largest (bottom) to smallest (top)
    for (let i = n; i >= 1; i--) {
        initial.A.push(i);
    }

    history.push(JSON.parse(JSON.stringify(initial)));

    const state = JSON.parse(JSON.stringify(initial));

    moves.forEach(move => {
        state[move.from].pop();
        state[move.to].push(move.disk);

        history.push(JSON.parse(JSON.stringify(state)));
    });

    document.getElementById("minimumMoves").textContent =
        moves.length;

    render();
}

// Display disks in correct order
function render() {
    const state = history[currentStep];

    Object.keys(rodElements).forEach(rodName => {
        const rod = rodElements[rodName];
        rod.innerHTML = "";

        // Reverse the bottom-to-top array for display:
        // smallest disk first (top), largest last (bottom)
        const displayDisks = [...state[rodName]].reverse();

        displayDisks.forEach(size => {
            const disk = document.createElement("div");

            disk.className = "disk";
            disk.style.width = `${35 + size * 24}px`;
            disk.style.background = colors[size - 1];
            disk.title = `Disk ${size}`;

            rod.appendChild(disk);
        });
    });

    document.getElementById("moveCount").textContent =
        currentStep;

    const percentage = Math.round(
        (currentStep / moves.length) * 100
    );

    document.getElementById("progress").textContent =
        percentage + "%";

    document.getElementById("progressBar").style.width =
        percentage + "%";

    if (currentStep === 0) {
        document.getElementById("message").textContent =
            "Initial position: All " +
            diskCount.value +
            " disks are on Source rod A.";

        document.getElementById("status").textContent = "READY";
    } else {
        const move = moves[currentStep - 1];

        document.getElementById("message").textContent =
            `Move ${currentStep}: Move disk ${move.disk} ` +
            `from rod ${move.from} to rod ${move.to}.`;

        document.getElementById("status").textContent =
            "MOVING";
    }

    if (currentStep === moves.length) {
        document.getElementById("message").textContent =
            "Completed! All disks reached Destination rod C.";

        document.getElementById("status").textContent =
            "COMPLETED";
    }
}

// Next movement
function nextStep() {
    if (currentStep < moves.length) {
        currentStep++;
        render();
    }
}

// Previous movement
function previousStep() {
    if (currentStep > 0) {
        currentStep--;
        render();
    }
}

// Automatic animation
function startAnimation() {
    clearInterval(timer);
    timer = null;
    isPaused = false;

    if (currentStep === moves.length) {
        currentStep = 0;
        render();
    }

    document.getElementById("status").textContent =
        "PLAYING";

    timer = setInterval(() => {
        if (currentStep < moves.length) {
            nextStep();
        } else {
            clearInterval(timer);
            timer = null;
        }
    }, Number(speed.value));
}

// Pause animation
function pauseAnimation() {
    clearInterval(timer);
    timer = null;
    isPaused = true;

    document.getElementById("status").textContent =
        "PAUSED";
}

// Resume animation
function resumeAnimation() {
    if (isPaused) {
        startAnimation();
    }
}

// Reset to starting position
function resetAnimation() {
    clearInterval(timer);
    timer = null;
    isPaused = false;
    currentStep = 0;
    render();
}

// Button events
document.getElementById("startBtn").addEventListener(
    "click", startAnimation
);

document.getElementById("pauseBtn").addEventListener(
    "click", pauseAnimation
);

document.getElementById("resumeBtn").addEventListener(
    "click", resumeAnimation
);

document.getElementById("nextBtn").addEventListener(
    "click", () => {
        clearInterval(timer);
        timer = null;
        isPaused = false;
        nextStep();
    }
);

document.getElementById("prevBtn").addEventListener(
    "click", () => {
        clearInterval(timer);
        timer = null;
        isPaused = false;
        previousStep();
    }
);

document.getElementById("resetBtn").addEventListener(
    "click", resetAnimation
);

diskCount.addEventListener("change", prepareAnimation);

// Load the application
prepareAnimation();