/*
===========================================
MARVEL MISSION TRACKER
PART 3D - DATABASE CONNECTION
===========================================
*/


const checklist = document.getElementById("checklist");



/*
===========================================
BUILD DATABASE CARDS
===========================================
*/


function loadProjects(projectArray){


    checklist.innerHTML = "";


    let currentSaga = "";

    let currentPhase = "";



    projectArray.forEach(project => {



        /*
        CREATE SAGA HEADER
        */


        if(project.saga !== currentSaga){


            currentSaga = project.saga;


            currentPhase = "";


            const sagaTitle =
            document.createElement("h2");


            sagaTitle.className="sagaTitle";


            sagaTitle.innerText =
            currentSaga;


            checklist.appendChild(
            sagaTitle
            );


        }



        /*
        CREATE PHASE HEADER
        */


        if(project.phase !== currentPhase){


            currentPhase = project.phase;


            const phaseTitle =
            document.createElement("h3");


            phaseTitle.className="phaseTitle";


            phaseTitle.innerText =
            currentPhase;


            checklist.appendChild(
            phaseTitle
            );

        }



        /*
        CREATE PROJECT CARD
        */


        const card =
        document.createElement("div");


        card.className="project";



        card.innerHTML = `

            <img 
            class="poster"
            src="${project.poster}"
            onerror="this.src='posters/default.jpg'"
            >


            <div class="info">


                <div class="title">

                ${project.title}

                </div>


                <div class="type">

                ${project.type}

                </div>


                <div class="release">

                Released:
                ${project.release}

                </div>


                <div class="runtime">

                Runtime:
                ${formatRuntime(project.runtime)}

                </div>
                <div class="checkArea">

                 <input 
type="checkbox"
data-id="${project.id}"
>

<div class="statusText">
INCOMPLETE
</div>

</div>


            </div>



            <div class="checkArea">


        `;



        checklist.appendChild(card);



    });


}



/*
===========================================
TIME FORMATTER
===========================================
*/


function formatRuntime(minutes){


    if(minutes === 0){

        return "TBA";

    }


    const hours =
    Math.floor(minutes / 60);


    const mins =
    minutes % 60;



    if(hours === 0){

        return `${mins} min`;

    }


    return `${hours}h ${mins}m`;

}



/*
===========================================
INITIAL LOAD
===========================================
*/


loadProjects(marvelProjects);
/*
===========================================
MISSION PROGRESS TRACKER
===========================================
*/

const checkboxes = document.querySelectorAll(
    '.project input[type="checkbox"]'
);

const progressBar = document.getElementById("progressBar");
const percentText = document.getElementById("percent");
const completedCount = document.getElementById("completedCount");
const timeRemaining = document.getElementById("timeRemaining");


function updateProgress(){

    let completed = 0;
    let totalTime = 0;


    checkboxes.forEach(box => {

        if(box.checked){

    completed++;

    const project = marvelProjects.find(
        p => p.id === box.dataset.id
    );

    if(project){
        totalTime += project.runtime;
    }

    const card = box.closest(".project");

    card.classList.add("completed");

    card.querySelector(".statusText").innerText =
    "MISSION COMPLETE";


} else {


    const card = box.closest(".project");

    card.classList.remove("completed");

    card.querySelector(".statusText").innerText =
    "INCOMPLETE";


}

    });


    const totalProjects = marvelProjects.length;


    const percent = Math.round(
        (completed / totalProjects) * 100
    );


    progressBar.style.width =
    percent + "%";


    percentText.innerText =
    percent + "%";
    updateRank(percent);


    completedCount.innerText =
    completed;


    const remaining =
    marvelProjects.reduce(
        (total, project) =>
        total + project.runtime,0
    ) - totalTime;


    const hours =
    Math.floor(remaining / 60);


    const minutes =
    remaining % 60;


    timeRemaining.innerText =
    `${hours}h ${minutes}m`;

}



checkboxes.forEach(box => {

    // Load saved progress
    const saved =
    localStorage.getItem(box.dataset.id);


    if(saved === "completed"){

        box.checked = true;

    }


    box.addEventListener(
        "change",
        () => {

            if(box.checked){

    localStorage.setItem(
        box.dataset.id,
        "completed"
    );


    const project =
    marvelProjects.find(
        p => p.id === box.dataset.id
    );


    if(project){

        showAchievement(
            project.achievement
        );

    }

}
           


            updateProgress();

        }
    );

});


updateProgress();
/*
===========================================
DOOMSDAY COUNTDOWN
===========================================
*/


const countdown =
document.getElementById("countdown");


// Change this date if needed
const doomsdayDate =
new Date("December 18, 2026 00:00:00").getTime();



function updateCountdown(){


    const now =
    new Date().getTime();


    const distance =
    doomsdayDate - now;


    if(distance < 0){

        countdown.innerHTML =
        "THREAT ACTIVE";

        return;

    }


    const days =
    Math.floor(distance /
    (1000 * 60 * 60 * 24));


    const hours =
    Math.floor(
    (distance %
    (1000 * 60 * 60 * 24))
    /
    (1000 * 60 * 60)
    );


    const minutes =
    Math.floor(
    (distance %
    (1000 * 60 * 60))
    /
    (1000 * 60)
    );


    const seconds =
    Math.floor(
    (distance %
    (1000 * 60))
    /
    1000
    );


    countdown.innerHTML =
    `${days}D : ${hours}H : ${minutes}M : ${seconds}S`;

}


updateCountdown();


setInterval(
updateCountdown,
1000
);
function showAchievement(text){

    const popup =
    document.getElementById(
        "achievementPopup"
    );

    const achievementText =
    document.getElementById(
        "achievementText"
    );


    achievementText.innerText =
    text;


    popup.classList.add("show");


    setTimeout(() => {

        popup.classList.remove("show");

    },4000);

}
function updateRank(percent){

    const rank =
    document.getElementById("rank");

    const nextRank =
    document.getElementById("nextRank");


    if(percent >= 100){

        rank.innerText =
        "DOOM DEFENSE COMPLETE";

        nextRank.innerText =
        "EARTH-616 PROTECTED";


    } else if(percent >= 75){

        rank.innerText =
        "MULTIVERSE DEFENDER";

        nextRank.innerText =
        "NEXT: DOOM DEFENSE COMPLETE";


    } else if(percent >= 50){

        rank.innerText =
        "AVENGER INITIATE";

        nextRank.innerText =
        "NEXT: MULTIVERSE DEFENDER";


    } else if(percent >= 25){

        rank.innerText =
        "S.H.I.E.L.D. AGENT";

        nextRank.innerText =
        "NEXT: AVENGER INITIATE";


    } else {

        rank.innerText =
        "S.H.I.E.L.D. RECRUIT";

        nextRank.innerText =
        "NEXT: S.H.I.E.L.D. AGENT";

    }

}
/*
===========================================
S.H.I.E.L.D. BOOT SEQUENCE
===========================================
*/


const bootScreen =
document.getElementById("bootScreen");


const bootText =
document.getElementById("bootText");


const messages = [

"INITIALIZING SYSTEM...",

"CONNECTING TO S.H.I.E.L.D. DATABASE...",

"LOADING EARTH-616 TIMELINE...",

"VERIFYING DOOMSDAY PROTOCOL...",

"ACCESS GRANTED."

];


let messageIndex = 0;



function runBoot(){

    if(messageIndex < messages.length){

        const line = document.createElement("p");

        line.innerText = messages[messageIndex];

        bootText.parentElement.appendChild(line);

        messageIndex++;

        setTimeout(runBoot, 700);

    } else {

        setTimeout(() => {

    bootScreen.remove();

}, 1200);

    }

}


        setTimeout(()=>{


            bootScreen.style.display =
            "none";


        },1200);


    



runBoot();
document.getElementById("resetProgress").addEventListener("click", () => {

    if(confirm("Reset all mission progress?")){

        localStorage.clear();

        location.reload();

    }

});