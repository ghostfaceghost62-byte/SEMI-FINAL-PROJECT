setInterval(() => {
    const clock = document.getElementById("clock");
    if(clock){
        clock.innerHTML = new Date().toLocaleTimeString('en-US', { hour12: false });
    }
}, 1000);


function toggleMode() {
    const isOverdrive = document.body.classList.toggle("overdrive-mode");
    
    localStorage.setItem("overdrive", isOverdrive);
    playBeep(isOverdrive ? 220 : 880); 
}


function greeting() {
    console.log("System initialized... Welcome, User.");
}


const cards = document.querySelectorAll('.tilt-card');
cards.forEach(card => {
    card.addEventListener('mousemove', e => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -15;
        const rotateY = ((x - centerX) / centerX) * 15;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
});


const text = "Malupitang website ni Arope | Intro to Web Design";
let index = 0;
function typeWriter() {
    if (index < text.length) {
        document.getElementById("typing-text").innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 50);
    }
}


function loadTheme() {
    const savedMode = localStorage.getItem("overdrive");
    if (savedMode === "true") {
        document.body.classList.add("overdrive-mode");
    }
}


window.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'o') toggleMode();
    if (e.key.toLowerCase() === 'g') alert("System Override: Hello Ian Laurenz!");
});


setInterval(() => {
    document.getElementById('ram-usage').innerText = Math.floor(Math.random() * (95 - 40) + 40);
    document.getElementById('cpu-usage').innerText = Math.floor(Math.random() * (30 - 5) + 5);
}, 3000);


const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
function playBeep(freq) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.01, audioCtx.currentTime);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.1);
}


const cursorGlow = document.getElementById('cursor-glow');
window.addEventListener('mousemove', (e) => {
    cursorGlow.style.left = e.clientX + 'px';
    cursorGlow.style.top = e.clientY + 'px';
});


function initializeSystem() {
    greeting();   
    loadTheme();  
    typeWriter(); 
}