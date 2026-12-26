
// =================================
// GREETING FUNCTION
// =================================

function showGreeting() {
    const name = document.getElementById("nameInput").value.trim();

    if (name === "") {
        alert("Please enter your name first!");
        return;
    }

    document.getElementById("userName").textContent =
        "To: " + name + "," + "\nFrom: Surya.";

    document.getElementById("messageText").textContent =
        "Hai, " +
        "another year is coming, and I just wanna wish you all the best. " + 
        "I hope this year brings you lots of happiness, good memories, " +
        "and everything you've been hoping for. I'm really glad I got " +
        "to know you. Hopefully, this year will bring more little moments " +
        "and memories that we can look back on with a smile. " +
        "Keep being yourself, and never forget that you deserve all " +
        "the good things coming your way. " + 
        "Keep the spirit to live this year and never give up, " + name;

    document.getElementById("welcome").classList.add("hidden");
    document.getElementById("greeting").classList.remove("hidden");
}

function goBack() {
    document.getElementById("greeting").classList.add("hidden");
    document.getElementById("welcome").classList.remove("hidden");
}


// =================================
// FIREWORKS ANIMATION
// =================================

const canvas = document.getElementById("fireworks");
const ctx = canvas.getContext("2d");

let fireworks = [];
let particles = [];
let confetti = [];

function resizeCanvas() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;

    canvas.style.width = window.innerWidth + "px";
    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

const colors = [
    "#FFD700",
    "#FF4D6D",
    "#00E5FF",
    "#FFFFFF",
    "#B388FF",
    "#FF8C42",
    "#7CFF6B"
];


// ROCKET LAUNCH

function launchFirework() {
    const x = Math.random() * window.innerWidth;
    const targetY = Math.random() * window.innerHeight * 0.65 + 40;

    fireworks.push({
        x: x,
        y: window.innerHeight + 10,
        targetY: targetY,
        speed: 7 + Math.random() * 4,
        color: colors[Math.floor(Math.random() * colors.length)]
    });
}


// EXPLOSION

function explode(x, y, color) {
    const amount = 120;

    for (let i = 0; i < amount; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 1;

        particles.push({
            x: x,
            y: y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            life: 100,
            maxLife: 100,
            size: Math.random() * 3 + 1,
            color: color
        });
    }

    for (let i = 0; i < 30; i++) {
        confetti.push({
            x: x,
            y: y,
            vx: (Math.random() - 0.5) * 8,
            vy: Math.random() * 5 + 1,
            rotation: Math.random() * 360,
            life: 100,
            color: colors[Math.floor(Math.random() * colors.length)]
        });
    }
}


// ANIMATION LOOP

function animate() {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

    // Rockets
    for (let i = fireworks.length - 1; i >= 0; i--) {
        const rocket = fireworks[i];

        rocket.y -= rocket.speed;

        ctx.beginPath();
        ctx.arc(rocket.x, rocket.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = rocket.color;
        ctx.shadowBlur = 20;
        ctx.shadowColor = rocket.color;
        ctx.fill();
        ctx.shadowBlur = 0;

        if (rocket.y <= rocket.targetY) {
            explode(rocket.x, rocket.y, rocket.color);
            fireworks.splice(i, 1);
        }
    }

    // Particles
    for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.045;
        p.vx *= 0.99;
        p.life--;

        ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 12;
        ctx.shadowColor = p.color;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        if (p.life <= 0) {
            particles.splice(i, 1);
        }
    }

    // Confetti
    for (let i = confetti.length - 1; i >= 0; i--) {
        const c = confetti[i];

        c.x += c.vx;
        c.y += c.vy;
        c.rotation += 5;
        c.life--;

        ctx.save();
        ctx.globalAlpha = Math.max(0, c.life / 100);
        ctx.translate(c.x, c.y);
        ctx.rotate(c.rotation * Math.PI / 180);
        ctx.fillStyle = c.color;
        ctx.fillRect(-3, -5, 6, 10);
        ctx.restore();

        if (c.life <= 0) {
            confetti.splice(i, 1);
        }
    }

    ctx.globalAlpha = 1;
    ctx.shadowBlur = 0;

    requestAnimationFrame(animate);
}


// START FIREWORKS

setInterval(launchFirework, 350);

for (let i = 0; i < 6; i++) {
    setTimeout(launchFirework, i * 1000);
}

animate();
