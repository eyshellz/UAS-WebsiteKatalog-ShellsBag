function updateTime() {
    const greetingEl = document.getElementById("greeting");
    const clockEl = document.getElementById("clock");

    // kalau element tidak ada, hentikan fungsi
    if (!greetingEl || !clockEl) return;

    const now = new Date();
    const hour = now.getHours();
    const minute = now.getMinutes();

    let greeting = "Welcome";
    let icon = "✨";

    if (hour < 12) {
        greeting = "Good Morning";
        icon = "🌤️";
    } else if (hour < 18) {
        greeting = "Good Afternoon";
        icon = "☀️";
    } else {
        greeting = "Good Evening";
        icon = "🌙";
    }

    const time =
        (hour < 10 ? "0" : "") + hour + ":" +
        (minute < 10 ? "0" : "") + minute;

    greetingEl.innerHTML = icon + " " + greeting;
    clockEl.innerHTML = time;
}

setInterval(updateTime, 60000);
updateTime();

//BANNER GREETING//
function updateBannerGreeting() {
    const now = new Date();
    const hour = now.getHours();

    let greeting = "WELCOME";

    if (hour < 12) {
        greeting = "GOOD MORNING";
    } else if (hour < 18) {
        greeting = "GOOD AFTERNOON";
    } else {
        greeting = "GOOD EVENING";
    }

    const bannerGreeting = document.getElementById("banner-greeting");
    if (bannerGreeting) {
        bannerGreeting.innerText = greeting;
    }
}

updateBannerGreeting();