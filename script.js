const start = document.querySelector(".start");
const hidden = document.querySelector(".hidden");
const seeBtn = document.querySelector(".see-btn");
const ignorBtn = document.querySelector(".ignor-btn");
const heading = document.querySelector(".heading");

seeBtn.addEventListener("click", see);

ignorBtn.addEventListener("click", ignor);

function see(){
    start.style.display = "none";
    hidden.classList.add("visible");
    requestAnimationFrame(() => {
        hidden.classList.add("show");
    });
}

function ignor(){
    ignorBtn.style.display = "none";
    heading.textContent = "У тебя нет выбора😆";
}
