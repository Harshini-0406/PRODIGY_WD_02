let timer;

let milliseconds = 0;
let seconds = 0;
let minutes = 0;
let hours = 0;

const display = document.getElementById("display");

function updateDisplay(){

    display.textContent =

        `${String(hours).padStart(2,'0')}:` +

        `${String(minutes).padStart(2,'0')}:` +

        `${String(seconds).padStart(2,'0')}:` +

        `${String(milliseconds).padStart(3,'0')}`;
}

function runStopwatch(){

    milliseconds += 10;

    if(milliseconds >= 1000){

        milliseconds = 0;
        seconds++;
    }

    if(seconds >= 60){

        seconds = 0;
        minutes++;
    }

    if(minutes >= 60){

        minutes = 0;
        hours++;
    }

    updateDisplay();
}

/* Start */

document.getElementById("start").addEventListener("click",()=>{

    clearInterval(timer);

    timer = setInterval(runStopwatch,10);
});

/* Pause */

document.getElementById("pause").addEventListener("click",()=>{

    clearInterval(timer);
});

/* Reset */

document.getElementById("reset").addEventListener("click",()=>{

    clearInterval(timer);

    milliseconds = 0;
    seconds = 0;
    minutes = 0;
    hours = 0;

    updateDisplay();

    document.getElementById("laps").innerHTML = "";
});

/* Lap */

document.getElementById("lap").addEventListener("click",()=>{

    const li = document.createElement("li");

    li.textContent =
    "Lap - " + display.textContent;

    document.getElementById("laps")
    .appendChild(li);
});