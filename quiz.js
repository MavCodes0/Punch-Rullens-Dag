const d1 = document.getElementById("div1");
const d2 = document.getElementById("div2");
const d3 = document.getElementById("div3");

const r1 = document.getElementById("c1");
const w1 = document.getElementById("w1");
const w2 = document.getElementById("w2");
const w3 = document.getElementById("w3");

const r2 = document.getElementById("c2");
const w4 = document.getElementById("w4");
const w5 = document.getElementById("w5");
const w6 = document.getElementById("w6");

r1.onclick = function(){
    d1.style.display = 'none';
    d2.classList.add('visible');
}

r2.onclick = function(){
    d2.classList.remove('visible');
    d2.style.display = 'none';
    d3.style.display = 'block';
}

w1.onclick = w2.onclick = w3.onclick = function(){
    alert("Fel svar, försök igen!");
}

w4.onclick = w5.onclick = w6.onclick = function(){
    alert("Fel svar, försök igen!");
}
