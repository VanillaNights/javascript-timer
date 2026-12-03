let display_hour, display_minute, display_second;
let hour, minute, second;
let h, m, s , dh, dm, ds;
let timeInterval;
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
    //One more important thing: You're overwriting display_hour
    //  with a number. After that, it no longer refers to your
    //  HTML element. better approach is to create a new variable.
    dh = Number(display_hour.textContent);
    dm = Number(display_minute.textContent);
    ds = Number(display_second.textContent);
    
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

    cat.src = "./gif/cat_sleeps.gif"
}


// USER PROGRESS --better be done by toggle for now let's let it go.
upo = document.getElementById("user-progress-open");
up = document.getElementById("user-progress");

function open_user_progress() {
    up.style.display = "flex";
    upo.style.display = "none";
}