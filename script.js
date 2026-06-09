// =========================
// ECG CHART
// =========================

const ecgCtx = document.getElementById("ecgChart");

let ecgData = [20, 80, 30, 90, 25, 75, 20, 85, 25, 70];

const ecgChart = new Chart(ecgCtx, {
    type: "line",
    data: {
        labels: Array(10).fill(""),
        datasets: [{
            data: ecgData,
            borderColor: "#00c6ff",
            borderWidth: 3,
            pointRadius: 0,
            tension: 0.4
        }]
    },
    options: {
        responsive: true,
        maintainAspectRatio: false,

        plugins: {
            legend: {
                display: false
            }
        },

        scales: {
            x: {
                display: false
            },
            y: {
                display: false
            }
        }
    }
});

// ECG Animation

setInterval(() => {

    ecgData.shift();

    ecgData.push(
        Math.floor(Math.random() * 80) + 20
    );

    ecgChart.update();

}, 700);


// =========================
// LIVE VITALS
// =========================

const vitalCards =
document.querySelectorAll(".vital-card h2");

setInterval(() => {

    vitalCards[0].innerText =
        `${80 + Math.floor(Math.random()*10)} BPM`;

    vitalCards[1].innerText =
        `${16 + Math.floor(Math.random()*4)}/min`;

    vitalCards[3].innerText =
        `${95 + Math.floor(Math.random()*4)}%`;

}, 3000);


// =========================
// RISK CIRCLE ANIMATION
// =========================

const riskCircle =
document.querySelector(".risk-circle");

let risk = 78;

setInterval(() => {

    risk += Math.floor(Math.random()*3)-1;

    if(risk < 70) risk = 70;
    if(risk > 85) risk = 85;

    riskCircle.innerText =
        risk + "%";

}, 2000);


// =========================
// ALERT SYSTEM
// =========================

const alerts = [

    "RCI Threshold Exceeded",

    "SpO₂ Below 92%",

    "Heart Rate Elevated",

    "Respiratory Rate Increased",

    "Possible Infection Detected"

];

function showAlert(){

    const div =
    document.createElement("div");

    div.classList.add("floating-alert");

    div.innerText =
        alerts[
            Math.floor(
                Math.random() *
                alerts.length
            )
        ];

    document.body.appendChild(div);

    setTimeout(() => {

        div.remove();

    },4000);

}

setInterval(showAlert,15000);


// =========================
// CLOCK
// =========================

const clock =
document.createElement("div");

clock.className = "clock";

document.body.appendChild(clock);

setInterval(() => {

    const now = new Date();

    clock.innerText =
        now.toLocaleTimeString();

},1000);