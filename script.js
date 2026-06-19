const text =
"Hey Gunnu ❤️, today is your special day. This little surprise is made with lots of love, memories and happiness just for you.";

let i = 0;

function typeWriter() {

if(i < text.length){

document.getElementById("typewriter").innerHTML += text.charAt(i);

i++;

setTimeout(typeWriter,50);

}

}

typeWriter();

const music =
document.getElementById("music");

document
.getElementById("startBtn")
.addEventListener("click",()=>{

music.play();

window.scrollTo({
top:window.innerHeight,
behavior:"smooth"
});

});

function createHeart(){

const heart =
document.createElement("div");

heart.classList.add("heart");

heart.innerHTML="❤️";

heart.style.left =
Math.random()*100+"vw";

heart.style.fontSize =
Math.random()*20+20+"px";

document.body.appendChild(heart);

setTimeout(()=>{
heart.remove();
},5000);

}

setInterval(createHeart,400);

const images =
document.querySelectorAll(".gallery img");

const lightbox =
document.getElementById("lightbox");

const lightboxImg =
document.getElementById("lightbox-img");

images.forEach(img=>{

img.addEventListener("click",()=>{

lightbox.style.display="flex";

lightboxImg.src=img.src;

});

});

document
.getElementById("close")
.addEventListener("click",()=>{

lightbox.style.display="none";

});

let count=0;

const photos =
document.getElementById("photos");

const interval =
setInterval(()=>{

count++;

photos.innerText=count;

if(count===15){

clearInterval(interval);

}

},100);

document
.getElementById("celebrateBtn")
.addEventListener("click",()=>{

confetti({
particleCount:300,
spread:180,
origin:{y:0.6}
});

});