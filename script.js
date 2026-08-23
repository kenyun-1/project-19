const menuButton = document.querySelector(".menu-btn");
const navList = document.querySelector(".nav-lists");

menuButton.addEventListener("click", function(){
navList.classList.toggle("open");

if (navList.classList.contains("open")){
    menuButton.textContent = "X";
}
else{
    menuButton.textContent = "☰";
}
});

