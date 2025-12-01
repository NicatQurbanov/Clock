const time = document.getElementById('time');

function Time() {
    const date = new Date()
    time.textContent = `${date.getHours()}:${date.getMinutes()}:${date.getSeconds()}`
}

setInterval(Time, 1)
