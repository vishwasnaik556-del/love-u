function showMessage() {

    // Show hidden love message
    document.getElementById("message").style.display = "block";
   

    // Change button text
    document.querySelector("button").innerHTML = "❤️ Forever Yours ❤️";

    // Create floating hearts
    for (let i = 0; i < 30; i++) {

        let heart = document.createElement("div");
        heart.innerHTML = "💖";
        heart.style.position = "fixed";
        heart.style.left = Math.random() * 100 + "vw";
        heart.style.top = "100vh";
        heart.style.fontSize = (20 + Math.random() * 30) + "px";
        heart.style.pointerEvents = "none";
        heart.style.animation = `fly ${3 + Math.random() * 3}s linear forwards`;

        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 6000);
    }
}

// Heart animation
const style = document.createElement("style");
style.innerHTML = `
@keyframes fly{
    from{
        transform:translateY(0) rotate(0deg);
        opacity:1;
    }
    to{
        transform:translateY(-120vh) rotate(360deg);
        opacity:0;
    }
}
`;
document.head.appendChild(style);
// Love Letter

const text =
"My Dear Bhuvi ❤️\n\nEvery heartbeat reminds me of you. Every smile becomes more beautiful because of you. Thank you for being the most special person in my life. I promise to always respect you, support you, and stand by your side. ❤️";

let i = 0;

function typeWriter(){

    if(i < text.length){

        document.getElementById("typing").innerHTML += text.charAt(i);

        i++;

        setTimeout(typeWriter,40);
    }
}

setTimeout(typeWriter,1500);


// Proposal

function showProposal(){

    document.getElementById("proposal").style.display="block";
}

// YES Button

function yesAnswer(){

    alert("❤️ Thank You My Love ❤️\n\nThis is the happiest moment of my life! 💖🌹");
}// Fireworks Effect

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

function firework() {

    let x = Math.random() * canvas.width;
    let y = Math.random() * canvas.height / 2;

    for (let i = 0; i < 50; i++) {

        ctx.beginPath();
        ctx.arc(
            x + Math.random() * 120 - 60,
            y + Math.random() * 120 - 60,
            3,
            0,
            Math.PI * 2
        );

        ctx.fillStyle = `hsl(${Math.random() * 360},100%,60%)`;
        ctx.fill();
    }

    setTimeout(() => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
    }, 500);
}

setInterval(firework, 2000);
// ❤️ Days Together
const startDate = new Date("2025-01-01"); // ನಿಮ್ಮ date ಇಲ್ಲಿ change ಮಾಡಿ

function updateDays() {
    const today = new Date();
    const diff = today - startDate;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    document.getElementById("days").innerHTML =
        days + " Days Together 💖";
}

updateDays();

// 🌹 Falling Roses
setInterval(() => {

    let rose = document.createElement("div");
    rose.className = "rose";
    rose.innerHTML = "🌹";

    rose.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 8000);

}, 600);

// 🎉 Confetti on YES
function yesAnswer(){

    for(let i=0;i<80;i++){

        let c=document.createElement("div");

        c.innerHTML="🎉";

        c.style.position="fixed";
        c.style.left=Math.random()*100+"vw";
        c.style.top=Math.random()*100+"vh";
        c.style.fontSize="30px";

        document.body.appendChild(c);

        setTimeout(()=>c.remove(),3000);
    }

    alert("❤️ Thank You My Love ❤️");
}