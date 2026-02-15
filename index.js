const startBtn = document.getElementById("btn-start")
const stopBtn = document.getElementById("btn-stop")
const resetBtn = document.getElementById("btn-reset")

startBtn.addEventListener("click", StartTimer)
stopBtn.addEventListener("click", StopTimer)
resetBtn.addEventListener("click", resetTimer)

let interval
let ms = 0
let sec = 0
const tensHtml = document.getElementById("tens")
const secondHtml = document.getElementById("second")

function StartTimer() {
    interval = setInterval(increaseTime, 10)

}

function increaseTime() {
    ms++
    if (ms < 10) {
        tensHtml.innerText = "0" + ms
    } else if (ms >= 10 && ms <= 99) {
        tensHtml.innerText = ms
    } else {
        sec++
        ms = 0
        tensHtml.innerText = "0" + ms

    }
    if (sec < 10) {
        secondHtml.innerText = "0" + sec
    } else if (sec >= 10 && sec <= 60) {
        secondHtml.innerText = sec
    }



}
function StopTimer() {
    clearInterval(interval)

}


function resetTimer() {
    ms = 0
    sec = 0
    tensHtml.innerText = "0" + ms
    secondHtml.innerText = "0" + sec
    clearInterval(interval)


}
