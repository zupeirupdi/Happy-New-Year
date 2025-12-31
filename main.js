// Create and inject CSS
const style = document.createElement('style');
style.textContent = `
    @import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@900&display=swap');
    @import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');

    :root {
        --bg-color: #000000;
        --gold: #FFD700;
        --gold-light: #FFEC8B;
        --purple: #4B0082;
    }

    body {
        margin: 0;
        padding: 0;
        height: 100vh;
        background-color: var(--bg-color);
        /* Deep luxurious gradient */
        background: radial-gradient(circle at center, #1a0b2e 0%, #000000 100%);
        color: white;
        font-family: 'Montserrat', sans-serif;
        display: flex;
        flex-direction: column;
        justify-content: center;
        align-items: center;
        overflow: hidden;
        perspective: 1000px;
    }

    .container {
        position: relative;
        z-index: 10;
        display: flex;
        flex-direction: column;
        align-items: center;
        text-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }

    .year-display {
        display: flex;
        align-items: center;
        font-size: clamp(6rem, 25vw, 16rem);
        font-weight: 900;
        line-height: 1;
        letter-spacing: -0.05em;
        position: relative;
    }

    /* Gradient Text for the Year */
    .static-part {
        background: linear-gradient(to bottom, #fff, #b4b4b4);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    /* Slider / Spinner for 5->6 */
    .spinner-mask {
        height: 1em;
        overflow: hidden;
        position: relative;
        padding-top: 0.1em;
    }

    .spinner {
        display: flex;
        flex-direction: column;
        transform: translateY(0);
        transition: transform 2s cubic-bezier(0.34, 1.56, 0.64, 1);
    }

    .digit {
        height: 1em;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(to bottom, #fff, #b4b4b4);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
    }

    .digit-new {
        /* Matches other digits */
        background: linear-gradient(to bottom, #fff, #b4b4b4);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        position: relative;
    }

    /* "Happy New Year" Message */
    .message {
        margin-top: 1rem;
        font-family: 'Great Vibes', cursive;
        font-size: clamp(2.5rem, 6vw, 5rem);
        color: var(--gold);
        opacity: 0;
        transform: scale(0.8) translateY(30px);
        transition: all 1.2s cubic-bezier(0.19, 1, 0.22, 1);
        text-shadow: 0 0 20px rgba(255, 215, 0, 0.3);
    }
    
    .message.show {
        opacity: 1;
        transform: scale(1) translateY(0);
    }

    /* Particle Canvas */
    canvas {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
    }
`;
document.head.appendChild(style);

// Canvas for Fireworks/Confetti
const canvas = document.createElement('canvas');
const ctx = canvas.getContext('2d');
document.body.appendChild(canvas);

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resize);
resize();

// UI Build
const container = document.createElement('div');
container.className = 'container';

const yearRow = document.createElement('div');
yearRow.className = 'year-display';

const staticTxt = document.createElement('div');
staticTxt.className = 'static-part';
staticTxt.textContent = '202';

const mask = document.createElement('div');
mask.className = 'spinner-mask';

const spinner = document.createElement('div');
spinner.className = 'spinner';

const d5 = document.createElement('div');
d5.className = 'digit';
d5.textContent = '5';

const d6 = document.createElement('div');
d6.className = 'digit digit-new';
d6.textContent = '6';

spinner.appendChild(d5);
spinner.appendChild(d6);
mask.appendChild(spinner);

yearRow.appendChild(staticTxt);
yearRow.appendChild(mask);

const msg = document.createElement('div');
msg.className = 'message';
msg.textContent = 'Happy New Year';

container.appendChild(yearRow);
container.appendChild(msg);
document.body.appendChild(container);

// Animation Logic
setTimeout(() => {
    // Scroll Up: Move slider UP by 1em (height of 5)
    // -1em means 5 goes up out, 6 comes up in.
    spinner.style.transform = 'translateY(-1em)';

    setTimeout(() => {
        msg.classList.add('show');
        explodeFireworks();
    }, 1200);
}, 2000);

// Firework System
let particles = [];
const colors = ['#FFD700', '#FF0055', '#00DDFF', '#FFFFFF', '#FF8C00'];

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 8 + 2;
        this.vx = Math.cos(angle) * speed;
        this.vy = Math.sin(angle) * speed;
        this.color = colors[Math.floor(Math.random() * colors.length)];
        this.life = 1;
        this.decay = Math.random() * 0.02 + 0.01;
        this.gravity = 0.15;
    }
    update() {
        this.x += this.vx;
        this.y += this.vy;
        this.vy += this.gravity;
        this.vx *= 0.96;
        this.vy *= 0.96;
        this.life -= this.decay;
    }
    draw() {
        ctx.globalAlpha = this.life;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

function createFirework(x, y) {
    for (let i = 0; i < 60; i++) {
        particles.push(new Particle(x, y));
    }
}

function explodeFireworks() {
    // Initial big blast
    createFirework(window.innerWidth / 2, window.innerHeight / 2);

    // Random blasts loop
    setInterval(() => {
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * (window.innerHeight * 0.6);
        createFirework(x, y);
    }, 800);

    animate();
}

function animate() {
    // Trail effect
    ctx.fillStyle = 'rgba(0,0,0,0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    for (let i = particles.length - 1; i >= 0; i--) {
        particles[i].update();
        particles[i].draw();
        if (particles[i].life <= 0) particles.splice(i, 1);
    }
    requestAnimationFrame(animate);
}
