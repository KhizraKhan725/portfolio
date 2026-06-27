/* =====================================
   DARK / LIGHT MODE
===================================== */

const themeBtn = document.getElementById("theme-toggle");

themeBtn.addEventListener("click", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){

        document.body.style.background="#ffffff";
        document.body.style.color="#111827";

        themeBtn.innerHTML="☀️";

    }

    else{

        document.body.style.background="#0f172a";
        document.body.style.color="#ffffff";

        themeBtn.innerHTML="🌙";

    }

});


/* =====================================
   TYPING EFFECT
===================================== */

const typingElement = document.querySelector(".typing-text");

const words = [

"Computer Science Student",

"AI Enthusiast",

"Full Stack Developer",

"Frontend Developer",

"Backend Developer",

"Generative AI Learner"

];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!deleting){

        typingElement.textContent = currentWord.substring(0,charIndex);

        charIndex++;

        if(charIndex > currentWord.length){

            deleting = true;

            setTimeout(typeEffect,1200);

            return;
        }

    }

    else{

        typingElement.textContent=currentWord.substring(0,charIndex);

        charIndex--;

        if(charIndex < 0){

            deleting=false;

            wordIndex++;

            if(wordIndex>=words.length){

                wordIndex=0;

            }

        }

    }

    setTimeout(typeEffect,deleting?45:100);

}

typeEffect();


/* =====================================
   SMOOTH SCROLL
===================================== */

document.querySelectorAll('a[href^="#"]').forEach(anchor=>{

anchor.addEventListener("click",function(e){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

});

});


/* =====================================
   ACTIVE NAVBAR LINK
===================================== */

const sections=document.querySelectorAll("section");

const navLinks=document.querySelectorAll("nav ul li a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-120;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});


/* =====================================
   SCROLL REVEAL
===================================== */

const revealElements=document.querySelectorAll("section");

function reveal(){

revealElements.forEach(section=>{

const windowHeight=window.innerHeight;

const revealTop=section.getBoundingClientRect().top;

const revealPoint=120;

if(revealTop<windowHeight-revealPoint){

section.style.opacity="1";

section.style.transform="translateY(0px)";

}

});

}

revealElements.forEach(section=>{

section.style.opacity="0";

section.style.transform="translateY(70px)";

section.style.transition="all .8s ease";

});

window.addEventListener("scroll",reveal);

reveal();


/* =====================================
   CONTACT FORM
===================================== */

const form=document.querySelector("form");

if(form){

form.addEventListener("submit",(e)=>{

e.preventDefault();

alert("✅ Thank you! Your message has been received.");

form.reset();

});

}


/* =====================================
   CURRENT YEAR
===================================== */

const footer=document.querySelector("footer p:last-child");

if(footer){

footer.innerHTML=`© ${new Date().getFullYear()} Khizra Khan. All Rights Reserved.`;

}


/* =====================================
   CONSOLE MESSAGE
===================================== */

console.log("🚀 Portfolio Website Loaded Successfully!");