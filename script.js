// in one rotation there is 360 deg
// in 12 hour there is 360 deg => 1 hour = 30deg
// in 60 minutes there is 360 deg => 1 minute = 6deg
// in 60 seconds there is 360 deg => 1 second = 6deg
function updateClock() {
    const now = new Date();

    const second = now.getSeconds();
    const minute = now.getMinutes();
    const hour = now.getHours();

    const secondDeg = second * 6; // 360/60
    const minuteDeg = minute * 6 + second * 0.1; // 6 per minute + 0.1 per second
    const hourDeg = (hour % 12) * 30 + minute * 0.5; // 360/12 = 30, and 0.5 per minute

    document.getElementById("second").style.transform = `rotate(${secondDeg}deg)`;
    document.getElementById("minute").style.transform = `rotate(${minuteDeg}deg)`;
    document.getElementById("hour").style.transform = `rotate(${hourDeg}deg)`;
}

// Update every second
setInterval(updateClock, 1000);

// Initial call to avoid delay
updateClock();
