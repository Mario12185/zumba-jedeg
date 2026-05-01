function register(){
let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

if(user !== "" && pass !== ""){
localStorage.setItem("user", user);
localStorage.setItem("pass", pass);

document.getElementById("error").innerText = "Inscription réussie ✔";
}else{
document.getElementById("error").innerText = "Remplis tous les champs";
}
}

function login(){
let user = document.getElementById("username").value;
let pass = document.getElementById("password").value;

let savedUser = localStorage.getItem("user");
let savedPass = localStorage.getItem("pass");

if(user === savedUser && pass === savedPass){
document.getElementById("loginPage").style.display = "none";
document.getElementById("app").style.display = "block";
}else{
document.getElementById("error").innerText = "Identifiants incorrects";
}
}

window.onload = function(){
let user = localStorage.getItem("user");

if(user){
document.getElementById("loginPage").style.display = "none";
document.getElementById("app").style.display = "block";
}
}
let images = [
"assets/images/slide1.jpg",
"assets/images/slide2.jpg",
"assets/images/slide3.jpg",
"assets/images/slide4.jpg"
];

let i = 0;

setInterval(()=>{
i++;
if(i>=images.length){i=0;}
document.querySelector(".slider").style.backgroundImage =
"url('" + images[i] + "')";
},3000);