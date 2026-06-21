// COUNTER ANIMATION

const counters = document.querySelectorAll('.counter');

counters.forEach(counter => {

    counter.innerText = '0';

    const updateCounter = () => {

        const target = +counter.getAttribute('data-target');

        const current = +counter.innerText;

        const increment = target / 100;

        if(current < target){

            counter.innerText = `${Math.ceil(current + increment)}`;

            setTimeout(updateCounter, 30);

        }

        else{

            counter.innerText = target;

        }

    };

    updateCounter();

});


// STICKY NAVBAR

window.addEventListener("scroll", function(){

    const navbar = document.querySelector(".navbar");

    navbar.classList.toggle("sticky", window.scrollY > 50);

});


// MOBILE MENU

const hamburger = document.querySelector(".hamburger");

const navLinks = document.querySelector(".nav-links");

hamburger.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});


// CONTACT FORM

const form = document.querySelector(".contact-form");

form.addEventListener("submit", function(e){

    e.preventDefault();

    alert("Message Sent Successfully!");

});


// SCROLL ANIMATION

const cards = document.querySelectorAll(
    ".about-card, .module-card, .feature-card, .stat-card"
);

window.addEventListener("scroll", revealCards);

function revealCards(){

    const triggerBottom = window.innerHeight * 0.85;

    cards.forEach(card => {

        const cardTop = card.getBoundingClientRect().top;

        if(cardTop < triggerBottom){

            card.classList.add("show");

        }

    });

}

revealCards();


// PROFESSIONAL QUIZ SYSTEM


// CORRECT ANSWER

function correctAnswer(button){

    // disable all buttons
    const parent = button.parentElement;

    const buttons = parent.querySelectorAll("button");

    buttons.forEach(btn => {

        btn.disabled = true;

    });

    // green correct button
    button.style.background = "#16a34a";

    button.innerHTML = "✔ Correct Answer";

    // notification
    showNotification("Correct Answer!", "success");
}


// WRONG ANSWER

function wrongAnswer(button){

    const parent = button.parentElement;

    const buttons = parent.querySelectorAll("button");

    buttons.forEach(btn => {

        btn.disabled = true;

    });

    // red wrong button
    button.style.background = "#dc2626";

    button.innerHTML = "✖ Wrong Answer";

    // show correct option
    buttons.forEach(btn => {

        if(btn.getAttribute("data-correct") === "true"){

            btn.style.background = "#16a34a";

            btn.innerHTML = "✔ Correct Answer";

        }

    });

    // notification
    showNotification("Wrong Answer", "error");
}


// NOTIFICATION

function showNotification(message, type){

    const notification = document.createElement("div");

    notification.classList.add("notification");

    notification.innerHTML = message;

    if(type === "success"){

        notification.classList.add("success");

    }

    else{

        notification.classList.add("error");

    }

    document.body.appendChild(notification);

    setTimeout(() => {

        notification.remove();

    }, 2500);

}


// TYPING ACTIVITY

function checkTyping(){

    const originalText =
    "Computers help students learn modern technology.";

    const userText =
    document.getElementById("typingInput").value;

    const result =
    document.getElementById("typingResult");

    if(userText.trim() === originalText){

        result.innerHTML = "✔ Excellent Typing!";
        result.style.color = "#16a34a";

        showNotification(
            "Typing Activity Completed!",
            "success"
        );

    }

    else{

        result.innerHTML =
        "✖ Try Again Carefully";

        result.style.color = "#dc2626";

        showNotification(
            "Typing Does Not Match",
            "error"
        );

    }

}


// CYBER SAFETY ACTIVITY

function safePractice(card,isSafe){

    if(isSafe){

        card.style.background = "#16a34a";

        card.innerHTML = "✔ Safe Practice";

        showNotification(
            "Correct Safe Practice!",
            "success"
        );

    }

    else{

        card.style.background = "#dc2626";

        card.innerHTML = "✖ Unsafe Practice";

        showNotification(
            "This is Unsafe!",
            "error"
        );

    }

}


// INTERNET SAFETY CHALLENGE

function internetChallenge(button,isCorrect){

    const parent =
    button.parentElement;

    const buttons =
    parent.querySelectorAll("button");

    buttons.forEach(btn => {

        btn.disabled = true;

    });

    if(isCorrect){

        button.style.background = "#16a34a";

        button.innerHTML = "✔ Correct";

        showNotification(
            "Great Internet Safety Choice!",
            "success"
        );

    }

    else{

        button.style.background = "#dc2626";

        button.innerHTML = "✖ Wrong";

        showNotification(
            "That Choice is Unsafe",
            "error"
        );

    }

}


// ALGORITHM CHALLENGE

function checkAlgorithm(){

    const step1 =
    document.getElementById("step1")
    .value.toLowerCase();

    const step2 =
    document.getElementById("step2")
    .value.toLowerCase();

    const step3 =
    document.getElementById("step3")
    .value.toLowerCase();

    const step4 =
    document.getElementById("step4")
    .value.toLowerCase();

    const result =
    document.getElementById("algorithmResult");

    if(
        step1.includes("boil") &&
        step2.includes("tea") &&
        step3.includes("pour") &&
        step4.includes("sugar")
    ){

        result.innerHTML =
        "✔ Correct Algorithm!";

        result.style.color = "#16a34a";

        showNotification(
            "Excellent Logic Building!",
            "success"
        );

    }

    else{

        result.innerHTML =
        "✖ Incorrect Order";

        result.style.color = "#dc2626";

        showNotification(
            "Try Again Carefully",
            "error"
        );

    }

}


// LOGIC PUZZLE

function checkLogicAnswer(){

    const answer =
    document.getElementById("logicAnswer").value;

    const result =
    document.getElementById("logicResult");

    if(answer == 10){

        result.innerHTML =
        "✔ Correct Pattern!";

        result.style.color = "#16a34a";

        showNotification(
            "Excellent Problem Solving!",
            "success"
        );

    }

    else{

        result.innerHTML =
        "✖ Wrong Answer";

        result.style.color = "#dc2626";

        showNotification(
            "Try Again",
            "error"
        );

    }

}


// MEMORY GAME

function hideSequence(){

    document.getElementById(
    "memorySequence"
    ).innerHTML = "Sequence Hidden";

}


function checkMemory(){

    const input =
    document.getElementById(
    "memoryInput"
    ).value.toLowerCase();

    const result =
    document.getElementById(
    "memoryResult"
    );

    if(
        input.includes("html") &&
        input.includes("css") &&
        input.includes("javascript")
    ){

        result.innerHTML =
        "✔ Excellent Memory!";

        result.style.color = "#16a34a";

        showNotification(
            "Memory Challenge Completed!",
            "success"
        );

    }

    else{

        result.innerHTML =
        "✖ Incorrect Sequence";

        result.style.color = "#dc2626";

        showNotification(
            "Try Again Carefully",
            "error"
        );

    }

}


// PROFESSIONAL SCRATCH PLAYGROUND

let position = 40;


// MOVE CHARACTER

function updateCharacter(){

    const character =
    document.getElementById(
    "scratchCharacter"
    );

    character.style.left =
    position + "px";

}


// JUMP

function jumpCharacter(){

    const character =
    document.getElementById(
    "scratchCharacter"
    );

    character.classList.add("jump");

    showSpeech("Jumping ⬆");

    setTimeout(() => {

        character.classList.remove("jump");

    }, 700);

}


// DANCE

function danceCharacter(){

    const character =
    document.getElementById(
    "scratchCharacter"
    );

    character.classList.add("dance");

    showSpeech("🎉 Dancing Mode");

    setTimeout(() => {

        character.classList.remove("dance");

    }, 2000);

}


// SPEECH FUNCTION

function showSpeech(message){

    const bubble =
    document.getElementById(
    "speechBubble"
    );

    bubble.innerHTML = message;

}


// ====================================
// CATCH THE BUG GAME
// ====================================

window.addEventListener("load", () => {

    let bugScore = 0;

    const bug =
    document.getElementById("bug");

    const gameArea =
    document.querySelector(".bug-area");


    // MOVE BUG

    function moveBug(){

        const maxX =
        gameArea.clientWidth - 80;

        const maxY =
        gameArea.clientHeight - 80;

        const randomX =
        Math.floor(Math.random() * maxX);

        const randomY =
        Math.floor(Math.random() * maxY);

        bug.style.left =
        randomX + "px";

        bug.style.top =
        randomY + "px";

    }


    // CLICK BUG

    bug.addEventListener("click", () => {

        bugScore++;

        document.getElementById(
        "bugScore"
        ).innerHTML = bugScore;

        moveBug();

    });


    // START GAME

    moveBug();

});


// FINAL EXAM

let examScore = 0;


// CHECK ANSWER

function checkAnswer(button,isCorrect){

    const parent =
    button.parentElement;

    // STOP MULTIPLE CLICKS

    if(
    parent.classList.contains(
    "done"
    )){

        return;

    }

    parent.classList.add(
    "done"
    );

    const buttons =
    parent.querySelectorAll(
    "button"
    );

    // CORRECT

    if(isCorrect){

        button.style.background =
        "#22c55e";

        button.style.color =
        "white";

        button.innerHTML +=
        " ✔";

        examScore++;

    }

    // WRONG

    else{

        button.style.background =
        "#ef4444";

        button.style.color =
        "white";

        button.innerHTML +=
        " ✖";

        // SHOW CORRECT ANSWER

        buttons.forEach(btn => {

            if(
            btn.getAttribute(
            "onclick"
            ).includes("true")
            ){

                btn.style.background =
                "#22c55e";

                btn.style.color =
                "white";

            }

        });

    }

    // UPDATE SCORE

    document.getElementById(
    "finalScore"
    ).innerHTML = examScore;

}


// FINAL RESULT

function showFinalResult(){

    const result =
    document.getElementById(
    "finalResult"
    );

    if(examScore >= 7){

        result.innerHTML = `

        <h1>
        🎉 Congratulations!
        </h1>

        <p>
        You passed the Final Assessment.
        </p>

        <h2>
        Final Score:
        ${examScore}/10
        </h2>

        `;

    }

    else{

        result.innerHTML = `

        <h1>
        📚 Keep Practicing
        </h1>

        <p>
        Review all modules and try again.
        </p>

        <h2>
        Final Score:
        ${examScore}/10
        </h2>

        `;

    }

}