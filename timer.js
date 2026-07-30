const timer = document.getElementById("timer");
const progressBar = document.getElementById("progressBar");
const startBtn = document.getElementById("startBtn");
const resetBtn = document.getElementById("resetBtn");

const totalTime = 60;

let timeLeft = totalTime;
let interval = null;

function updateTimer() {
    let minutes = Math.floor(timeLeft / 60);
    let seconds = timeLeft % 60;

    timer.textContent =
        `${String(minutes).padStart(2,'0')}:${String(seconds).padStart(2,'0')}`;

    let percent = (timeLeft / totalTime) * 100;
    progressBar.style.width = percent + "%";
}

startBtn.addEventListener("click", () => {

    if(interval) return;

    interval = setInterval(() => {

        if(timeLeft > 0){
            timeLeft--;
            updateTimer();
        }else{
            clearInterval(interval);
            interval = null;
            alert("Time's up!");
        }

    },1000);

});

resetBtn.addEventListener("click", () => {

    clearInterval(interval);
    interval = null;

    timeLeft = totalTime;
    updateTimer();

});

updateTimer();