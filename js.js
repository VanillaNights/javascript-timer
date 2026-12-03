const timeDisplay = document.querySelectorAll('.time-display');
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");
const start_button = document.getElementById("start-button");

const reset_button = document.getElementById("reset-button");
const pause_button= document.getElementById("pause-button");

let timer;
let isPaused = false;
//lets make these variables global so that we can use them in other functions.
//they are supposed to have when the function is paused and resumed. (I think...)
let display_hour;
let display_minute;
let display_second;
let hour;
let minute;
let second;

function startTimer() {
    if (isPaused) {
        isPaused = false;
        start_button.style.display = "none";
        pause_button.style.display = "block";
        timer = setInterval(updateTimer, 1000);
        return;
    }

    display_hour = Number(timeDisplay[0].textContent);
    display_minute = Number(timeDisplay[1].textContent);
    display_second = Number(timeDisplay[2].textContent);
    hour = Number(hours.value);
    minute = Number(minutes.value);
    second = Number(seconds.value);

    if (!Number.isInteger(hour) || hour < 0 || hour > 23) {
        alert("Hours must be a whole number from 0 to 23.");
        return;
    }
    if (!Number.isInteger(minute) || minute < 0 || minute > 59) {
        alert("Minutes must be a whole number from 0 to 59.");
        return;
    }
    if (!Number.isInteger(second) || second < 0 || second > 59) {
        alert("Seconds must be a whole number from 0 to 59.");
        return;
    }

    console.log("display hour : " + display_hour);
    console.log("display minute : " + display_minute);
    console.log("display second : " + display_second);
    console.log("hours : " + hour);
    console.log("minutes : " + minute);
    console.log("secounds : " + second);

//START BUTTON DISABLE + SHOW OTHER BUTTONS (PAUSE AND RESET)
    start_button.style.display = "none";
    reset_button.style.display = "block";
    pause_button.style.display = "block";


// CHANGE DISPLAY TIME BASED ON INPUTS
    if (hour < 10) {
        //after this we will only use display_hour.
        display_hour = hour; 
        timeDisplay[0].textContent = "0" + hour;
    }
    else {
        display_hour = hour;
        timeDisplay[0].textContent = hour;
    }
    if (minute < 10) {
        display_minute = minute;
        timeDisplay[1].textContent = "0" + minute;
    }
    else {
        display_minute = minute;
        timeDisplay[1].textContent = minute;
    }
    if (second < 10) {
        display_second = second;
        timeDisplay[2].textContent = "0" + second;
    }
    else {
        display_second = second;
        timeDisplay[2].textContent = second;
    }

    //reset the input values to 0 after the start button is clicked.
    hours.value = 0;
    minutes.value = 0;
    seconds.value = 0;

    //SETINTERVAL!-----------------------------------------------
    //timer is here because if I didn't somehow forse the 
    // interval to stop then the alert would go off every 1 secound. 
    timer = setInterval(updateTimer, 1000);
}

function updateTimer() {
        //if this function was outside of startTimer function
        //then this function would not recognize the variables.
        if (display_hour == 0 && display_minute == 0 && display_second == 0) {
            clearInterval(timer);
            isPaused = false;
            start_button.style.display = "block";
            start_button.textContent = "Start";
            reset_button.style.display = "none";
            pause_button.style.display = "none";

            //AUDIO DEFAULT
            //default audio from soundeffec foulder.
            const audio = new Audio("./soundeffects/mixkit-kids-cartoon-close-bells-2256.wav");
            audio.play();
            //alert("Time's up!");

            const popup = document.getElementById("popup");
            popup.style.display = "flex";
            return;
        }

        display_second--;
        if (display_second < 10) {
            timeDisplay[2].textContent = "0" + display_second;
        }
        else if (display_second < 60 && display_second >= 10) {
            timeDisplay[2].textContent = display_second;
        }
        //when minute - 1
        //make sure you realize why display secound == 0 would be wrong bellow!
        if (
            display_second < 0 && display_minute > 0 && display_hour >= 0
            ||
            display_second < 0 && display_minute >= 0 && display_hour > 0
        ) {
            display_minute--;
            display_second = 59;
        }
        if (display_minute < 10) {
            timeDisplay[1].textContent = "0" + display_minute;
        }
        else if (display_minute < 60) {
            timeDisplay[1].textContent = display_minute;
        }
        //min only changes when secound is == 0.
        //when minute becomes zero can we have secounds left? 
        // yes! then : 
        //when hour - 1
        if (display_second == 0 && display_minute < 0 && display_hour > 0) {
            display_hour--;
            display_minute = 59;
            timeDisplay[2].textContent = display_hour;
        }
        console.log("display_second in setint : " + display_second);
    
    }

function resetTimer() {
    clearInterval(timer);
    isPaused = false;
    display_hour = 0;
    display_minute = 0;
    display_second = 0;
    timeDisplay[0].textContent = "00";
    timeDisplay[1].textContent = "00";
    timeDisplay[2].textContent = "00";
    start_button.style.display = "block";
    start_button.textContent = "Start";
    reset_button.style.display = "none";
    pause_button.style.display = "none";
}

function pauseTimer() {
    display_hour = Number(timeDisplay[0].textContent);
    display_minute = Number(timeDisplay[1].textContent);
    display_second = Number(timeDisplay[2].textContent);
    clearInterval(timer);
    isPaused = true;
    start_button.style.display = "block";
    start_button.textContent = "Resume";
    reset_button.style.display = "block";
    pause_button.style.display = "none";

}
function closePopup() {
    const popup = document.getElementById("popup");
    popup.style.display = "none";
}
//CIRCLE PROGRESS BAR ---------------------------------------
const progressRing = document.querySelector("#progress-ring");
const circumference = 2 * Math.PI * 155;
progressRing.style.strokeDasharray = circumference;

const progress = remainingTime / totalTime;
progressRing.style.strokeDashoffset =
    circumference * (1 - progress);