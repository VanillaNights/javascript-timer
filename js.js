let display_hour, display_minute, display_second;
let hour, minute, second;
let h, m, s , dh, dm, ds;
let timeInterval = null;
// CONTROLS
let startButton = document.getElementById("start-btn");
let pauseButton = document.getElementById("pause-btn");
let resetButton = document.getElementById("reset-btn");

let cat = document.getElementById("cat-gif");

function run() {
    // CAT
    cat.src = "./gif/cat_works.gif"

    // CONTROLS
    startButton.style.display = "none";
    pauseButton.style.display = "block";

    // DISPLAY
    display_hour = document.getElementById("display-hours");
    display_minute = document.getElementById("display-minutes");
    display_second = document.getElementById("display-seconds");
    // INPUTS
    hour = document.getElementById("hours");
    minute = document.getElementById("minutes");
    second = document.getElementById("seconds");

    hour.disabled = true;
    minute.disabled = true;
    second.disabled = true;
    //One more important thing: You're overwriting display_hour
    //  with a number. After that, it no longer refers to your
    //  HTML element. better approach is to create a new variable.
    
    h = Number(hour.value);
    m = Number(minute.value);
    s = Number(second.value);
    //now reset the inputs for better looks
    hour.value = "";
    minute.value = "";
    second.value = "";
    //-------------------------------------------------------
    
     
    // WARNING ALERTS : after this we are sure evry number 
    // that we're calculating is right and we can use else 
    // insted of else if.
    if ( h > 23 ) { hour.value = ""};
    if ( m > 59 ) { minute.value = ""};
    if ( s > 59 ) { second.value = "" };
    if ( h > 23 || m > 59 || s > 59) {
        alert("you can enter up to 23:59:59");
    }

    /* FIRST DISPLAY - we might not need this after these changes bellow.
    if (h < 10) {display_hour.textContent = "0" + h} else {display_hour.textContent = h }
    if (m < 10) {display_minute.textContent = "0" + m} else {display_minute.textContent = m }
    if (s < 10) {display_second.textContent = "0" + s} else {display_second.textContent = s } */

    startTimer(h, m, s);
    

}
function startTimer(h, m, s) {
    if (timeInterval !== null) return;

    timeInterval = setInterval(() => {
        console.log(`h is ${h} and m is ${m} and s is ${s}`);
        let m_is_reduced = false;

        
        // DISPLAY THE CHANGES THAT HAS HAPPEND BELLOW
        if ( h < 10 ) {display_hour.textContent = "0" + h }
        else {display_hour.textContent = h };
        if ( m < 10 ) {display_minute.textContent = "0" + m }
        else {display_minute.textContent = m };
        if ( s < 10 ) {display_second.textContent = "0" + s }
        else {display_second.textContent = s };
        
        //WHEN FINISHED
        if ( h == 0 && m == 0 && s == 0) { 
            clearInterval(timeInterval) 
            cat.src = "./gif/cat_sleeps.gif"
            let sound = new Audio("./soundeffects/mixkit-funny-video-game-slide-2888.wav");
            sound.play();
            pauseButton.style.display = "none";
            startButton.style.display = "block";
            reset();
            return;
        }
        // WHEN HOUR CHANGES
        else if ( h > 0 && m == 0 && s == 0) { // ONLY CHANGES IF :
            h--; // will be shown after this.
            m = 59;
            s = 59;
        }
        // WHEN MINUTE CHANGES
        else if ( h >= 0 && m > 0 && s == 0 ) { //I think it's important to use else if instead if multiple if's.
            m--;
            s = 59;
        }
        else if ( h >= 0 && m >= 0 && s > 0 ) {
            s--;
        }

    }, 1000);
}

function reset() {
    clearInterval(timeInterval);
    // CONTROLS
    startButton.style.display = "block";
    pauseButton.style.display = "none";

    // INPUTS
    document.getElementById("hours").value = "";
    document.getElementById("minutes").value = "";
    document.getElementById("seconds").value = "";
    display_hour = document.getElementById("display-hours").textContent =  "00";
    display_minute = document.getElementById("display-minutes").textContent = "00";
    display_second = document.getElementById("display-seconds").textContent = "00";

    hour = document.getElementById("hours");
    minute = document.getElementById("minutes");
    second = document.getElementById("seconds");

    hour.disabled = false;
    minute.disabled = false;
    second.disabled = false;

    cat.src = "./gif/cat_sleeps.gif"

    suggestButtons.forEach((item) => item.classList.remove("moved"));
}

let resume = false;
function pause() { 
    h = Number(document.getElementById("display-hours").textContent);
    m = Number(document.getElementById("display-minutes").textContent);
    s = Number(document.getElementById("display-seconds").textContent);
    if (resume) {
        console.log(`resume => h : ${h}, m : ${m}, s : ${s}`);
        startTimer(h, m, s);
        resume = false //pause time now
        pauseButton.textContent = "PauseX";
        pauseButton.style.backgroundColor = "var(--theme-color-4)"
        cat.src = "./gif/cat_works.gif"
        return;
    }
    console.log(`pause => h : ${h}, m is ${m}, s is ${s}`);
    clearInterval(timeInterval);
    timeInterval = null;
    pauseButton.textContent = "resume";
    pauseButton.style.backgroundColor = "var(--theme-color-3)";
    resume = true
    cat.src = "./gif/cat_sleeps.gif"
}


// USER PROGRESS --better be done by toggle for now let's let it go.

const suggestButtons = document.querySelectorAll("#suggested-timers button");
const progress_btn = document.getElementById("progress");
const progress_container = document.getElementById("progress-container");
const progress_close = document.getElementById("progress-close");
// BUTTONS MOVMENT ANIMATIONS
suggestButtons.forEach((button) => {
    // DISPLAY
    display_hour = document.getElementById("display-hours");
    display_minute = document.getElementById("display-minutes");
    display_second = document.getElementById("display-seconds");
    // INPUTS
    h = document.getElementById("hours");
    m = document.getElementById("minutes");
    s = document.getElementById("seconds");

    button.addEventListener("click", () => {
        const wasMoved = button.classList.contains("moved");

        suggestButtons.forEach((item) => item.classList.remove("moved"));

        if (!wasMoved) button.classList.add("moved");
        if (button !== progress_btn) progress_container.classList.remove("notebook-bg");
        if (button === suggestButtons[0]) { // 10
            display_hour.textContent = "00"; h.value = 0;
            display_second.textContent = "00"; s.value = 0;
            display_minute.textContent = "10";
            m.value = "10";
        }
        else if (button === suggestButtons[1]) {  // 15
            display_hour.textContent = "00"; h.value = 0;
            display_second.textContent = "00"; s.value = 0;
            display_minute.textContent = "15";
            m.value = "15";
        }
        else if (button === suggestButtons[2]) { // 30
            display_hour.textContent = "00"; h.value = 0;
            display_second.textContent = "00"; s.value = 0;
            display_minute.textContent = "30";
            m.value = "30";
        }
        else if (button === suggestButtons[3]) { // 60
            display_minute.textContent = "00"; m.value = 0;
            display_second.textContent = "00"; s.value = 0;
            display_hour.textContent = '01';
            h.value = 1;
        }
        
    });
});

progress_btn.addEventListener("click", () => {
    progress_container.classList.add("notebook-bg");
});
progress_close.addEventListener("click", () => {
    progress_container.classList.remove("notebook-bg");
    suggestButtons[4].classList.remove("moved");
});