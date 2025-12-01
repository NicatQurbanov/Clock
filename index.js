const time = document.getElementById('time');

function Time() {
    const date = new Date();
    let hour = String(date.getHours()).padStart(2, '0');
    let minute = String(date.getMinutes()).padStart(2, '0');
    let second = String(date.getSeconds()).padStart(2, '0');
    time.textContent = `${hour}:${minute}:${second}`;
}

setInterval(Time, 1000)
