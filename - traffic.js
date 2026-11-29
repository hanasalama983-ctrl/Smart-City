// ================= HTML ELEMENTS =================

const mainLight = document.getElementById("mainLight");
const secondaryLight = document.getElementById("secondaryLight");

const mainStatus = document.getElementById("mainStatus");
const secondaryStatus = document.getElementById("secondaryStatus");

const timer = document.getElementById("timer");
const timerColor = document.getElementById("timerColor");
const nextSignal = document.getElementById("nextSignal");

const emergencyToggle = document.getElementById("emergencyToggle");


// ================= TRAFFIC SETTINGS =================

const greenTime = 10;
const yellowTime = 3;

let currentTime = greenTime;
let currentPhase = "green";
let emergencyMode = false;
let interval;


// ================= TRAFFIC PHASES =================

const phases = {
    green: {
        main: "green",
        secondary: "red",
        mainText: "Green",
        secondaryText: "RED",
        mainClass: "green-status",
        secondaryClass: "red-status",
        timerText: "Green",
        nextText: "Next : Yellow in 3 S"
    },

    yellow: {
        main: "yellow",
        secondary: "red",
        mainText: "Yellow",
        secondaryText: "RED",
        mainClass: "",
        secondaryClass: "red-status",
        timerText: "Yellow",
        nextText: "Next : Red"
    },

    secondaryGreen: {
        main: "red",
        secondary: "green",
        mainText: "RED",
        secondaryText: "Green",
        mainClass: "red-status",
        secondaryClass: "green-status",
        timerText: "Green",
        nextText: "Next : Yellow in 3 S"
    },

    secondaryYellow: {
        main: "red",
        secondary: "yellow",
        mainText: "RED",
        secondaryText: "Yellow",
        mainClass: "red-status",
        secondaryClass: "",
        timerText: "Yellow",
        nextText: "Next : Red"
    }
};


// ================= UPDATE TRAFFIC LIGHTS =================

function updateLight(lightElement, color) {
    if (!lightElement) return;

    lightElement.querySelectorAll(".light").forEach(light => {
        light.classList.toggle("active", light.classList.contains(color));
    });
}


// ================= UPDATE ROAD STATUS =================

function updateRoadStatus() {
    const phase = phases[currentPhase];

    if (!phase) return;

    updateLight(mainLight, phase.main);
    updateLight(secondaryLight, phase.secondary);

    mainStatus.textContent = phase.mainText;
    secondaryStatus.textContent = phase.secondaryText;

    mainStatus.className = `road-status ${phase.mainClass}`;
    secondaryStatus.className = `road-status ${phase.secondaryClass}`;

    timerColor.textContent = phase.timerText;
    nextSignal.textContent = phase.nextText;
}


// ================= UPDATE TIMER =================

function updateTimer() {
    timer.textContent = `${currentTime}S`;
}


// ================= CHANGE TRAFFIC PHASE =================

function changePhase() {
    const nextPhases = {
        green: ["yellow", yellowTime],
        yellow: ["secondaryGreen", greenTime],
        secondaryGreen: ["secondaryYellow", yellowTime],
        secondaryYellow: ["green", greenTime]
    };

    [currentPhase, currentTime] = nextPhases[currentPhase];

    updateRoadStatus();
    updateTimer();
}


// ================= START TRAFFIC SYSTEM =================

function startTraffic() {
    clearInterval(interval);

    currentTime = greenTime;
    currentPhase = "green";

    updateRoadStatus();
    updateTimer();

    interval = setInterval(() => {
        if (emergencyMode) return;

        currentTime--;

        if (currentTime <= 0) {
            changePhase();
        } else {
            updateTimer();
        }
    }, 1000);
}


// ================= EMERGENCY MODE =================

emergencyToggle.addEventListener("change", function () {
    emergencyMode = this.checked;

    if (emergencyMode) {
        clearInterval(interval);

        updateLight(mainLight, "red");
        updateLight(secondaryLight, "red");

        mainStatus.textContent = "STOP";
        secondaryStatus.textContent = "STOP";

        mainStatus.className = "road-status red-status";
        secondaryStatus.className = "road-status red-status";

        timer.textContent = "STOP";
        timerColor.textContent = "Emergency";
        nextSignal.textContent = "Emergency Mode Activated";

    } else {
        startTraffic();
    }
});


// ================= INITIALIZE TRAFFIC SYSTEM =================

startTraffic();