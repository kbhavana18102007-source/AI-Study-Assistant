/* TYPING EFFECT */

const text =
"Study Smarter, Not Harder";

let index = 0;

function typeEffect(){

    document.querySelector(".typing")
    .textContent =
    text.slice(0,index);

    index++;

    if(index <= text.length){

        setTimeout(typeEffect,100);

    }
}

typeEffect();

/* CHATBOT */

function toggleChat(){

    let chat =
    document.getElementById("chatBox");

    if(chat.style.display === "flex"){

        chat.style.display = "none";

    }

    else{

        chat.style.display = "flex";

    }
}

function sendMessage(){

    let input =
    document.getElementById("userInput");

    let message =
    input.value;

    if(message === "") return;

    let messages =
    document.getElementById("chatMessages");

    messages.innerHTML +=
    `<div class="user-message">${message}</div>`;

    let reply =
    "I'm your AI Study Assistant 🤖";

    if(message.toLowerCase().includes("python")){

        reply =
        "Python is widely used in AI and Data Science.";

    }

    if(message.toLowerCase().includes("physics")){

        reply =
        "Physics explains natural laws and technology.";

    }

    if(message.toLowerCase().includes("exam")){

        reply =
        "Revise consistently and stay confident 📚";

    }

    setTimeout(()=>{

        messages.innerHTML +=
        `<div class="bot-message">${reply}</div>`;

        messages.scrollTop =
        messages.scrollHeight;

    },500);

    input.value = "";
}
const weakSubjects = [

"Data Structures and Design",

"Physics for Information Science",

"Basics Electrical and Electronics Engineering"

];

let randomSubject =

weakSubjects[
Math.floor(Math.random()*weakSubjects.length)
];

document.getElementById("prediction")
.innerHTML =

`⚠ AI detected that
<b>${randomSubject}</b>
needs more revision and practice.`;
setTimeout(()=>{

    alert(
    "📚 Reminder: Complete today's study goals!"
    );

},5000);