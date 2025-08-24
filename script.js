let startBtn = document.querySelector("#start")
let stopBtn = document.querySelector("#stop")
let resetBtn = document.querySelector("#reset")
let timer = document.querySelector("#timer")

let timeLeft = 1500;
let interval;

function updateTimer (){
    const minutes = Math.floor(timeLeft / 60)
    const secondes = timeLeft % 60
    timer.innerHTML = `${minutes.toString().padStart(2,"0")}:
    ${secondes.toString().padStart(2,"0")}`
}

function startTimer(){
    interval = setInterval(()=>{
        timeLeft--
        updateTimer()
        if(timeLeft === 0){
            clearInterval(interval)
            alert("Time's Up !")
            timeLeft = 1500;
            updateTimer;
        }
    },1000)
}


function stopTimer(){
    clearInterval(interval)
}

function resetTimer(){
    clearInterval(interval)
    timeLeft = 1500;
    updateTimer();
}

startBtn.addEventListener("click", startTimer)
stopBtn.addEventListener("click", stopTimer)
resetBtn.addEventListener("click", resetTimer)
