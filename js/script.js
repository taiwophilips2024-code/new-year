/* ==========================================
   PHILIPS NEW YEAR EXPERIENCE
========================================== */


// ==========================================
// 1. WEBSITE ELEMENTS
// ==========================================

const welcomeScreen = document.getElementById("welcomeScreen");

const celebrationScreen = document.getElementById("celebrationScreen");

const visitorName = document.getElementById("visitorName");

const revealButton = document.getElementById("revealButton");

const visitorGreeting = document.getElementById("visitorGreeting");

const wishTitle = document.getElementById("wishTitle");

const wishMessage = document.getElementById("wishMessage");

const errorMessage = document.getElementById("errorMessage");

const againButton = document.getElementById("againButton");

const soundButton = document.getElementById("soundButton");


// ==========================================
// 2. 26 PERSONALIZED NEW YEAR WISHES
// ==========================================

const wishes = {

    A: {
        title: "YOUR YEAR OF ABUNDANCE",
        message: "May this year open extraordinary doors for you. May abundance, divine favour and beautiful opportunities locate you. May everything you lay your hands upon prosper, and may your greatest expectations become testimonies."
    },

    B: {
        title: "YOUR YEAR OF BREAKTHROUGHS",
        message: "May every limitation become a stepping stone to greatness. May you experience breakthroughs in your academics, career, finances and personal life. This year, may good news become your daily experience."
    },

    C: {
        title: "YOUR YEAR OF CELEBRATION",
        message: "May this year give you countless reasons to celebrate. May happiness fill your home, peace surround your heart and success follow your efforts. May your story become one worth telling."
    },

    D: {
        title: "YOUR YEAR OF DISTINCTION",
        message: "May you stand out wherever you find yourself. May excellence distinguish you, wisdom guide your decisions and greatness announce your presence. May this year bring achievements beyond your imagination."
    },

    E: {
        title: "YOUR YEAR OF EXCELLENCE",
        message: "May excellence become your identity this year. May your efforts produce outstanding results, your dreams receive wings and your opportunities exceed your expectations. May you shine in everything you do."
    },

    F: {
        title: "YOUR YEAR OF FAVOUR",
        message: "May you enjoy uncommon favour this year. May the right people, opportunities and blessings locate you. May doors open effortlessly, and may you experience kindness and goodness in unexpected places."
    },

    G: {
        title: "YOUR YEAR OF GREATNESS",
        message: "May greatness find expression in your life. May your talents create opportunities, your hard work produce results and your dreams become achievements. May this year take you to remarkable heights."
    },

    H: {
        title: "YOUR YEAR OF HARVEST",
        message: "May this year bring a beautiful harvest of all your good efforts. May your patience be rewarded, your sacrifices produce results and your expectations become testimonies. Your season of celebration is here."
    },

    I: {
        title: "YOUR YEAR OF IMPACT",
        message: "May your life make meaningful impact this year. May you become a blessing to others, an inspiration to many and a source of positive change wherever you find yourself."
    },

    J: {
        title: "YOUR YEAR OF JOY",
        message: "May genuine joy fill your days. May laughter replace worries, peace replace uncertainty and beautiful memories fill your year. May happiness become a constant visitor in your life."
    },

    K: {
        title: "YOUR YEAR OF KNOWLEDGE",
        message: "May wisdom, understanding and knowledge increase in your life. May every experience make you better, every opportunity teach you something valuable and every decision move you closer to greatness."
    },

    L: {
        title: "YOUR YEAR OF LIFTING",
        message: "May you experience remarkable lifting this year. May your efforts be recognised, your abilities celebrated and your progress become undeniable. May you rise beyond every limitation."
    },

    M: {
        title: "YOUR YEAR OF MANIFESTATION",
        message: "May the beautiful dreams you have carried begin to manifest. May your plans receive direction, your vision become clearer and your aspirations turn into tangible achievements."
    },

    N: {
        title: "YOUR YEAR OF NEW POSSIBILITIES",
        message: "May this year introduce you to opportunities you never imagined. May new beginnings bring beautiful experiences, meaningful connections and remarkable achievements into your life."
    },

    O: {
        title: "YOUR YEAR OF OPEN DOORS",
        message: "May doors of opportunities, favour and advancement open for you. May you never lack the courage to pursue your dreams or the wisdom to recognise opportunities when they come."
    },

    P: {
        title: "YOUR YEAR OF PROSPERITY",
        message: "May prosperity surround every area of your life. May your work flourish, your plans succeed and your efforts produce meaningful results. May you enjoy peace, progress and abundance."
    },

    Q: {
        title: "YOUR YEAR OF QUALITY",
        message: "May everything connected to you reflect quality and excellence. May you enjoy quality relationships, meaningful opportunities, outstanding achievements and beautiful experiences throughout the year."
    },

    R: {
        title: "YOUR YEAR OF REMARKABLE RESULTS",
        message: "May this year reward your determination with remarkable results. May your efforts never be wasted, your goals become achievable and your journey be filled with progress and fulfilment."
    },

    S: {
        title: "YOUR YEAR OF SUCCESS",
        message: "May success accompany you throughout this year. May your aspirations receive attention, your hard work yield results and your life become a beautiful reflection of progress and achievement."
    },

    T: {
        title: "YOUR YEAR OF TESTIMONIES",
        message: "May your days be filled with beautiful testimonies. May what once seemed impossible become possible, and may you have countless reasons to appreciate God for His goodness."
    },

    U: {
        title: "YOUR YEAR OF UNCOMMON FAVOUR",
        message: "May uncommon favour distinguish you this year. May opportunities meet preparation in your life, may helpers locate you and may your journey be filled with extraordinary blessings."
    },

    V: {
        title: "YOUR YEAR OF VICTORY",
        message: "May victory be your experience in every worthwhile pursuit. May challenges become opportunities for growth, may courage strengthen you and may you finish this year with beautiful achievements."
    },

    W: {
        title: "YOUR YEAR OF WONDERS",
        message: "May wonderful things happen in your life this year. May unexpected blessings bring smiles to your face and may every season introduce you to something beautiful."
    },

    X: {
        title: "YOUR YEAR OF EXTRAORDINARY POSSIBILITIES",
        message: "May this year be filled with extraordinary possibilities. May you discover new strengths, explore new opportunities and accomplish things you once considered beyond your reach."
    },

    Y: {
        title: "YOUR YEAR OF YES",
        message: "May this year bring positive answers to your sincere prayers. May opportunities say yes to your preparation, may your dreams receive support and may your expectations become beautiful realities."
    },

    Z: {
        title: "YOUR YEAR OF ZEAL AND ZENITH",
        message: "May your passion remain alive and your determination remain strong. May you reach new heights, accomplish remarkable things and finish this year stronger, wiser and better than ever."
    }

};


// ==========================================
// 3. GENERATE PERSONALIZED WISH
// ==========================================

function revealWish() {

    const name = visitorName.value.trim();

    if (name === "") {

        errorMessage.textContent = "Please enter your first name!";

        visitorName.focus();

        return;

    }

    if (!/^[\p{L}][\p{L}\s'-]*$/u.test(name)) {

        errorMessage.textContent = "Please enter a valid first name.";

        visitorName.focus();

        return;

    }

    const firstLetter = name[0].toLocaleUpperCase();

    const selectedWish = wishes[firstLetter];

    visitorGreeting.textContent =
    name.toLocaleUpperCase() + ",";

    wishTitle.textContent = selectedWish.title;

    wishMessage.textContent = selectedWish.message;

    welcomeScreen.classList.remove("active");

    setTimeout(() => {

        celebrationScreen.classList.add("active");

        startCelebration();

    }, 700);

}


revealButton.addEventListener("click", revealWish);


visitorName.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        revealWish();

    }

});


const canvas = document.getElementById("fireworks");

const ctx = canvas.getContext("2d");

let fireworks = [];

let particles = [];

let animationRunning = true;

let celebrationActive = false;


function resizeCanvas() {

    const ratio = Math.min(window.devicePixelRatio || 1, 2);

    canvas.width = window.innerWidth * ratio;

    canvas.height = window.innerHeight * ratio;

    canvas.style.width = window.innerWidth + "px";

    canvas.style.height = window.innerHeight + "px";

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


const fireworkColours = [

    "#FFD700",
    "#FF0000",
    "#00FFFF",
    "#FF00FF",
    "#FFFFFF",
    "#00FF00",
    "#FF8C00",
    "#9400D3"

];


class Firework {

    constructor() {

        this.x = Math.random() * window.innerWidth;

        this.y = window.innerHeight;

        this.targetY = Math.random() * window.innerHeight * 0.55 + 40;

        this.speed = 5 + Math.random() * 4;

        this.colour = fireworkColours[
            Math.floor(Math.random() * fireworkColours.length)
        ];

    }


    update() {

        this.y -= this.speed;

        if (this.y <= this.targetY) {

            this.exploded = true;

            explode(this.x, this.y, this.colour);

        }

    }


    draw() {

        ctx.beginPath();

        ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

        ctx.fillStyle = this.colour;

        ctx.shadowBlur = 15;

        ctx.shadowColor = this.colour;

        ctx.fill();

        ctx.shadowBlur = 0;

    }

}


class Particle {

    constructor(x, y, colour) {

        this.x = x;

        this.y = y;

        const angle = Math.random() * Math.PI * 2;

        const speed = Math.random() * 6 + 1;

        this.vx = Math.cos(angle) * speed;

        this.vy = Math.sin(angle) * speed;

        this.colour = colour;

        this.alpha = 1;

        this.size = Math.random() * 3 + 1;

    }


    update() {

        this.x += this.vx;

        this.y += this.vy;

        this.vy += 0.04;

        this.vx *= 0.985;

        this.vy *= 0.985;

        this.alpha -= 0.012;

    }


    draw() {

        ctx.save();

        ctx.globalAlpha = Math.max(0, this.alpha);

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = this.colour;

        ctx.shadowBlur = 12;

        ctx.shadowColor = this.colour;

        ctx.fill();

        ctx.restore();

    }

}


function explode(x, y, colour) {

    for (let i = 0; i < 100; i++) {

        particles.push(new Particle(x, y, colour));

    }

}


function animateFireworks() {

    if (!animationRunning) return;

    requestAnimationFrame(animateFireworks);

    ctx.clearRect(0, 0, canvas.width, canvas.height);


    if (celebrationActive && Math.random() < 0.09 && fireworks.length < 12) {

        fireworks.push(new Firework());

    }


    fireworks.forEach((firework, index) => {

        firework.update();

        firework.draw();

        if (firework.exploded) {

            fireworks.splice(index, 1);

        }

    });


    particles.forEach((particle, index) => {

        particle.update();

        particle.draw();

        if (particle.alpha <= 0) {

            particles.splice(index, 1);

        }

    });

}


animateFireworks();


// ==========================================
// 5. LIGHTNING
// ==========================================

let lightningTimer;


function startLightning() {

    clearTimeout(lightningTimer);

    function flash() {

        if (!celebrationActive) return;

        const lightning = document.getElementById("lightning");

        lightning.classList.remove("flash");

        void lightning.offsetWidth;

        lightning.classList.add("flash");

        lightningTimer = setTimeout(

            flash,

            Math.random() * 6000 + 5000

        );

    }

    lightningTimer = setTimeout(flash, 2000);

}


// ==========================================
// 6. CONFETTI
// ==========================================

function createConfetti() {

    const container = document.getElementById("confetti");

    const colours = [

        "gold",
        "red",
        "blue",
        "white",
        "purple",
        "lime",
        "orange"

    ];


    for (let i = 0; i < 150; i++) {

        const piece = document.createElement("div");

        piece.className = "confetti-piece";

        piece.style.left = Math.random() * 100 + "%";

        piece.style.backgroundColor =
            colours[Math.floor(Math.random() * colours.length)];

        piece.style.animationDuration =
            Math.random() * 4 + 3 + "s";

        piece.style.animationDelay =
            Math.random() * 3 + "s";

        container.appendChild(piece);

        setTimeout(() => {

            piece.remove();

        }, 10000);

    }

}


// ==========================================
// 7. DIGITAL CELEBRATION SOUND EFFECTS
// ==========================================

let audioContext = null;

let soundEnabled = true;


function playBanger() {

    if (!soundEnabled) return;

    if (!audioContext) {

        audioContext = new (
            window.AudioContext ||
            window.webkitAudioContext
        )();

    }

    if (audioContext.state === "suspended") {

        audioContext.resume();

    }


    // A short, synthetic celebratory pop.

    const oscillator = audioContext.createOscillator();

    const gain = audioContext.createGain();

    oscillator.type = "sawtooth";

    oscillator.frequency.setValueAtTime(
        180,
        audioContext.currentTime
    );

    oscillator.frequency.exponentialRampToValueAtTime(
        45,
        audioContext.currentTime + 0.18
    );

    gain.gain.setValueAtTime(
        0.12,
        audioContext.currentTime
    );

    gain.gain.exponentialRampToValueAtTime(
        0.001,
        audioContext.currentTime + 0.2
    );

    oscillator.connect(gain);

    gain.connect(audioContext.destination);

    oscillator.start();

    oscillator.stop(audioContext.currentTime + 0.2);

}


function celebrationSounds() {

    if (!celebrationActive) return;

    playBanger();

    setTimeout(() => {

        if (celebrationActive) {

            playBanger();

        }

    }, 700);

}


// ==========================================
// 8. START CELEBRATION
// ==========================================

function startCelebration() {

    celebrationActive = true;

    startLightning();

    createConfetti();

    celebrationSounds();

    // Opening fireworks burst.

    for (let i = 0; i < 8; i++) {

        setTimeout(() => {

            if (celebrationActive) {

                fireworks.push(new Firework());

            }

        }, i * 300);

    }

}


// ==========================================
// 9. SOUND CONTROL
// ==========================================

soundButton.addEventListener("click", function() {

    soundEnabled = !soundEnabled;

    soundButton.textContent = soundEnabled
        ? "🔊 SOUND ON"
        : "🔇 SOUND OFF";

});


// ==========================================
// 10. ANIMATED STARS
// ==========================================

function createStars() {

    const container = document.getElementById("stars");

    for (let i = 0; i < 100; i++) {

        const star = document.createElement("div");

        star.className = "star";

        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.width = Math.random() * 3 + 1 + "px";

        star.style.height = star.style.width;

        star.style.animationDelay = Math.random() * 3 + "s";

        container.appendChild(star);

    }

}

createStars();


// ==========================================
// 11. START AGAIN
// ==========================================

againButton.addEventListener("click", function() {

    celebrationActive = false;

    clearTimeout(lightningTimer);

    celebrationScreen.classList.remove("active");

    welcomeScreen.classList.add("active");

    visitorName.value = "";

    errorMessage.textContent = "";

    wishTitle.textContent = "";

    wishMessage.textContent = "";

    visitorName.focus();

    fireworks = [];

    particles = [];

    document.getElementById("confetti").innerHTML = "";

});