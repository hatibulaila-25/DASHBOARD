function weather() {

    document.getElementById("weather").innerHTML = "...";

    fetch("https://wttr.in/Zanzibar?format=%t")
    .then(res => res.text())
    .then(data => {
        document.getElementById("weather").innerHTML = data;
    })
    .catch(() => {
        document.getElementById("weather").innerHTML = "-";
    });
}

function rate() {

    document.getElementById("rate").innerHTML = "...";

    fetch("https://open.er-api.com/v6/latest/USD")
    .then(res => res.json())
    .then(data => {
        document.getElementById("rate").innerHTML = data.rates.TZS;
    })
    .catch(() => {
        document.getElementById("rate").innerHTML = "-";
    });
}

function population() {

    document.getElementById("population").innerHTML = "...";

    fetch("https://restcountries.com/v3.1/name/tanzania")
    .then(res => res.json())
    .then(data => {
        document.getElementById("population").innerHTML =
        data[0].population;
    })
    .catch(() => {
        document.getElementById("population").innerHTML = "-";
    });
}

function advice() {

    document.getElementById("advice").innerHTML = "...";

    fetch("https://api.adviceslip.com/advice")
    .then(res => res.json())
    .then(data => {
        document.getElementById("advice").innerHTML =
        data.slip.advice;
    })
    .catch(() => {
        document.getElementById("advice").innerHTML = "-";
    });
}

function loadAll() {
    weather();
    rate();
    population();
    advice();
}

loadAll();

document.getElementById("refresh").onclick = loadAll;