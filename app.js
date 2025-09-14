// JS: countdown.js
function countdownToPunchrullensDag() {
    const now = new Date();
    const thisYear = now.getFullYear();
    const nextEvent = new Date(`March 7, ${now.getMonth() > 2 ? thisYear + 1 : thisYear} 00:00:00`);
    const distance = nextEvent - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("countdown").innerText = `🎉 Det är ${days} dagar kvar till Punchrullens Dag!`;
}

countdownToPunchrullensDag();
setInterval(countdownToPunchrullensDag, 60 * 60 * 1000);


setInterval(() => {
    const img = document.createElement("img");
    img.src = "Punschrulle.webp";
    img.style.position = "fixed";
    img.style.left = Math.random() * 100 + "vw";
    img.style.top = "100vh";
    img.style.width = "40px";
    img.style.height = "auto";
    img.style.zIndex = "1000";
    img.style.animation = "floatUp 6s ease-out forwards";
    document.body.appendChild(img);
    const size = Math.random() * 20 + 30;
    img.style.width = size + "px";

    setTimeout(() => img.remove(), 6000);
}, 2500);

const p = document.getElementById("p2");
const b = document.getElementById("btn1");
btn1.onclick = function(){
    const strings = ["Punchrullar är ofta fyllda med sylt eller choklad.",
                    "De är rullade som en spiral, vilket gör dem lätt att skiva.",
                    'Namnet “punchrulle” kommer från engelska "Swiss roll"',
                    "Punchrullar kan fyllas med allt från grädde till bär.",
                    "De är populära på svenska fikabord.",
                    "Det finns glutenfria varianter av punchrullar.",
                    "Färgglada punchrullar används ibland som festdekoration.",
                    "Punchrullar bakas ofta i långpanna.",
                    "De kan serveras både som dessert och fika.",
                    "Punchrullar kan göras veganska med rätt ingredienser.",
                    "De är enkla att frysa in och ta fram vid behov.",
                    "En perfekt punchrulle är mjuk och saftig.",
                    "I Sverige äts punchrulle ofta till kaffe.",
                    "Vanlig fyllning är hallonsylt och grädde.",
                    "Punchrullar kan vara täckta med chokladglasyr.",
                    "De är roliga att dekorera med strössel eller nötter.",
                    "Punchrulle är en favorit på barnkalas.",
                    "Rulltekniken gör att fyllningen sprids jämnt.",
                    "De har funnits i Sverige i över hundra år.",
                    "En perfekt punchrulle får ingen spricka när den rullas ihop."];
    const randomString = strings[Math.floor(Math.random() * strings.length)];
    p2.textContent = randomString;
}