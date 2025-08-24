let startBtn = document.querySelector("#start")
let stopBtn = document.querySelector("#stop")
let resetBtn = document.querySelector("#reset")
let timer = document.querySelector("#timer")
let hourHand = document.querySelector("#hour")
let minuteHand = document.querySelector("#minute")
let secondHand = document.querySelector("#seconde")
let hours = document.querySelector("#hrs")
let minutes = document.querySelector("#min")
let seconds = document.querySelector("#sec")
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


function updateClock(){
    const now = new Date()
    const secondes = now.getSeconds();
    const minutes = now.getMinutes();
    const hours = now.getHours();
    const secondDeg = secondes * 6;
    const minuteDeg = minutes * 6 + secondes * 0.1;
    const hourDeg = (hours % 12) *30 + minutes * 0.5;
    secondHand.style.transform = `rotate(${secondDeg - 90}deg)`
    minuteHand.style.transform = `rotate(${minuteDeg - 90}deg)`
    hourHand.style.transform = `rotate(${hourDeg - 90}deg)`     

}

setInterval(()=>{
let currentTime = new Date()

hours.innerHTML = (currentTime.getHours()<10?"0":"") + currentTime.getHours()
minutes.innerHTML = (currentTime.getMinutes()<10?"0":"") + currentTime.getMinutes()
seconds.innerHTML = (currentTime.getSeconds()<10?"0":"") + currentTime.getSeconds()

},1000)






setInterval(updateClock, 1000);
updateClock();
