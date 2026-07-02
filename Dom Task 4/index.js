let chatInput = document.getElementById("chat-input");
let chatMessages = document.getElementById("chat-messages");

chatInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        if (chatInput.value.trim() !== "") {
            const li = document.createElement("li");
            li.textContent = chatInput.value;
            chatMessages.appendChild(li);

            chatInput.value = "";
        }
    }
});


let alertBtn = document.getElementById("alert-btn");
let alertMsg = document.getElementById("alert-msg");

alertBtn.addEventListener("click", function () {
    alertMsg.style.display = "block";

    setTimeout(function () {
        alertMsg.style.display = "none";
    }, 3000);
});


let startBtn = document.getElementById("start-btn");
let stopBtn = document.getElementById("stop-btn");
let counterDisplay = document.getElementById("counter-display");

let count = 0;
let timerId;

startBtn.addEventListener("click", function () {

    clearInterval(timerId);

    timerId = setInterval(function () {
        count++;
        counterDisplay.textContent = count;
    }, 1000);
});

stopBtn.addEventListener("click", function () {
    clearInterval(timerId);
});


let nameInput = document.getElementById("name-input");
let saveBtn = document.getElementById("save-btn");
let greetingName = document.getElementById("greeting-name");

let savedName = localStorage.getItem("savedName");

if (savedName) {
    greetingName.textContent = savedName;
}

saveBtn.addEventListener("click", function () {
    const name = nameInput.value;

    localStorage.setItem("savedName", name);
    greetingName.textContent = name;
});


let delegationList = document.getElementById("delegation-list");

delegationList.addEventListener("click", function (e) {

    if (e.target.tagName === "LI") {
        e.target.classList.toggle("completed");
    }

});