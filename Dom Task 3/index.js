let form = document.getElementById("user-form");
let span = document.getElementById("display-name");
form.addEventListener("submit", (event) => {
    event.preventDefault();
    let nameInput = document.getElementById("username-input");
    span.textContent = nameInput.value;
});
let buttons = document.querySelectorAll(".delete-btn");


buttons.forEach(function(button) {
    button.addEventListener("click", function(event) {
       let li = event.target.parentElement;
         li.remove();

    });
});
 let div = document.getElementById("container-box");
 console.log(div.children.length); 
let btn = document.getElementById("color-parent-btn");
btn.addEventListener("click", function(event) {
    event.target.parentElement.style.backgroundColor = "lightblue";
});