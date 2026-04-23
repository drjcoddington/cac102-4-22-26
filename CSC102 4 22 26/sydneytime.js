function updateSydneyTime() {
    const options = {
        timeZone: "Australia/Sydney",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    };

    const formatter = new Intl.DateTimeFormat("en-AU", options);
    const sydneyTime = formatter.format(new Date());

    document.getElementById("sydneyTime").textContent = sydneyTime;
}

// Update immediately
updateSydneyTime();

// Update every second
setInterval(updateSydneyTime, 1000);
