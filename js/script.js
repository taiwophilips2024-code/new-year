// ==========================================
// PHILIPS NEW YEAR CELEBRATION WEBSITE
// ==========================================


// 1. GET HTML ELEMENTS
const welcomeScreen = document.getElementById("welcomeScreen");
const celebrationScreen = document.getElementById("celebrationScreen");

const nameInput = document.getElementById("nameInput");
const revealButton = document.getElementById("revealButton");

const visitorGreeting = document.getElementById("visitorGreeting");
const wishTitle = document.getElementById("wishTitle");
const wishMessage = document.getElementById("wishMessage");

const replayButton = document.getElementById("replayButton");
const soundButton = document.getElementById("soundButton");

const fireworksCanvas = document.getElementById("fireworksCanvas");
const ctx = fireworksCanvas.getContext("2d");

const fireworksSound = document.getElementById("fireworksSound");


// 2. PERSONALIZED WISHES FOR A-Z
const wishes = {

    A: {
        title: "A Year of Amazing Opportunities",
        greeting: "A new year of amazing possibilities awaits you!",
        message: "May this year bring you abundant opportunities, remarkable achievements, divine favour and beautiful experiences. Keep believing in yourself. Your best chapters are still ahead!"
    },

    B: {
        title: "Brighter Days Ahead",
        greeting: "Brighter days and greater blessings await you!",
        message: "May your days be filled with happiness, peace, success and unforgettable moments. May every effort you make produce wonderful results."
    },

    C: {
        title: "Crowned With Success",
        greeting: "This year is another opportunity to conquer!",
        message: "May courage guide your decisions, wisdom direct your steps and success accompany your efforts. May you accomplish things you once thought impossible."
    },

    D: {
        title: "Dreams Becoming Reality",
        greeting: "Dream big because beautiful things are ahead!",
        message: "May your dreams find expression this year. May you receive the strength to pursue your goals and the grace to celebrate every milestone."
    },

    E: {
        title: "Excellence All The Way",
        greeting: "Excellence and extraordinary achievements await you!",
        message: "May this year distinguish you for greatness. May your hard work be rewarded, your talents find expression and your journey become a testimony."
    },

    F: {
        title: "Favour And Fulfilment",
        greeting: "Favour will speak for you this year!",
        message: "May you experience uncommon favour, fulfilment and progress. May the right opportunities locate you and may every new beginning bring something beautiful."
    },

    G: {
        title: "Greater Things Ahead",
        greeting: "Get ready for greater things!",
        message: "May this year exceed your expectations. May you grow in wisdom, experience meaningful progress and find reasons to be grateful every day."
    },

    H: {
        title: "Hope, Happiness And Honour",
        greeting: "Here comes another year of beautiful possibilities!",
        message: "May hope remain alive in your heart. May happiness fill your days and may your efforts bring honour and outstanding achievements."
    },

    I: {
        title: "Impact And Inspiration",
        greeting: "Imagine greater things and make them happen!",
        message: "May your life make a positive impact this year. May you inspire others, discover new possibilities and become better in everything you do."
    },

    J: {
        title: "Joy Without Limits",
        greeting: "Joy and wonderful surprises await you!",
        message: "May laughter never be far from you. May your year be filled with good news, beautiful memories, genuine friendships and remarkable achievements."
    },

    K: {
        title: "Kingdom Of Possibilities",
        greeting: "Keep moving because greatness is ahead!",
        message: "May you discover opportunities in unexpected places. May your determination remain strong and may your journey be filled with progress and fulfilment."
    },

    L: {
        title: "Limitless Possibilities",
        greeting: "Let this year be your year of progress!",
        message: "May nothing discourage you from pursuing your dreams. May your confidence grow, your efforts yield results and your future become brighter."
    },

    M: {
        title: "More Reasons To Celebrate",
        greeting: "More blessings, more progress and more happiness!",
        message: "May this year bring you meaningful accomplishments, wonderful relationships and unforgettable experiences. May every month give you something to celebrate."
    },

    N: {
        title: "New Beginnings, New Victories",
        greeting: "New year, new opportunities, new victories!",
        message: "May you embrace every new beginning with courage. May your steps lead to progress and may your year be filled with exciting achievements."
    },

    O: {
        title: "Outstanding Achievements",
        greeting: "Outstanding things are waiting for you!",
        message: "May you stand out for excellence, integrity and positive impact. May your hard work open doors and bring you closer to your dreams."
    },

    P: {
        title: "Purpose And Progress",
        greeting: "Progress will be part of your story this year!",
        message: "May you discover greater purpose, make meaningful progress and achieve remarkable things. May every step you take bring you closer to your aspirations."
    },

    Q: {
        title: "Quality Of Life",
        greeting: "Quality experiences and beautiful moments await!",
        message: "May this year bring you peace, wisdom, happiness and fulfilment. May you enjoy meaningful relationships and opportunities that make life better."
    },

    R: {
        title: "Rise And Radiate",
        greeting: "Rise higher and keep shining!",
        message: "May you overcome challenges, discover your strengths and achieve greater heights. May your journey inspire others and give you countless reasons to smile."
    },

    S: {
        title: "Success And Significance",
        greeting: "Success stories will follow your efforts!",
        message: "May your dedication produce excellent results. May you experience personal growth, meaningful achievements and opportunities that move your life forward."
    },

    T: {
        title: "Triumph And Testimonies",
        greeting: "This year will give you beautiful reasons to celebrate!",
        message: "May your journey be filled with victories, answered prayers and wonderful testimonies. May every challenge become an opportunity to learn and grow."
    },

    U: {
        title: "Uncommon Blessings",
        greeting: "Uncommon opportunities are ahead of you!",
        message: "May you experience unexpected blessings, meaningful connections and remarkable progress. May this year bring out the very best in you."
    },

    V: {
        title: "Victory And Visibility",
        greeting: "Victory is part of the journey ahead!",
        message: "May your efforts receive recognition and your talents create opportunities. May you experience growth, confidence and success in every important area of life."
    },

    W: {
        title: "Wonderful Things Await",
        greeting: "Wonderful things are coming your way!",
        message: "May your year be filled with happiness, peace, progress and unforgettable memories. May every day bring you closer to the life you desire."
    },

    X: {
        title: "Xtraordinary Experiences",
        greeting: "Expect extraordinary experiences this year!",
        message: "May this year be different in the most beautiful ways. May you discover new opportunities, achieve meaningful goals and experience genuine happiness."
    },

    Y: {
        title: "Your Year Of Greatness",
        greeting: "Your time to shine is here!",
        message: "May this year bring you closer to your dreams. May you grow, succeed, inspire others and enjoy every beautiful moment along the way."
    },

    Z: {
        title: "Zero Limits, Endless Possibilities",
        greeting: "Zoom into a year of greatness!",
        message: "May you approach this year with confidence and determination. May your journey be filled with exciting opportunities, remarkable achievements and lasting happiness."
    }

};


// 3. FIREWORKS SETTINGS
let fireworks = [];
let particles = [];

let celebrationActive = false;
let soundEnabled = true;


// Resize canvas
function resizeCanvas() {
    fireworksCanvas.width = window.innerWidth;
    fireworksCanvas.height = window.innerHeight;
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);


// 4. FIREWORKS CLASS
class Firework {

    constructor() {

        this.x = Math.random() * fireworksCanvas.width;
        this.y = fireworksCanvas.height;

        this.targetY = Math.random() * fireworksCanvas.height * 0.5;

        this.speed = 4 + Math.random() * 4;

        this.exploded = false;

        this.color = `hsl(${Math.random() * 360}, 100%, 60%)`;

    }


    update() {

        if (!this.exploded) {

            this.y -= this.speed;

            if (this.y <= this.targetY) {

                this.explode();

                this.exploded = true;

            }

        }

    }


    explode() {

        for (let i = 0; i < 70; i++) {

            particles.push(
                new Particle(this.x, this.y, this.color)
            );

        }

    }


    draw() {

        if (!this.exploded) {

            ctx.beginPath();

            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

            ctx.fillStyle = this.color;

            ctx.fill();

        }

    }

}


// 5. PARTICLE CLASS
class Particle {

    constructor(x, y, color) {

        this.x = x;
        this.y = y;

        this.color = color;

        this.angle = Math.random() * Math.PI * 2;

        this.speed = Math.random() * 6 + 1;

        this.alpha = 1;

        this.gravity = 0.04;

        this.friction = 0.96;

        this.size = Math.random() * 3 + 1;

    }


    update() {

        this.speed *= this.friction;

        this.x += Math.cos(this.angle) * this.speed;

        this.y += Math.sin(this.angle) * this.speed;

        this.y += this.gravity;

        this.alpha -= 0.012;

    }


    draw() {

        ctx.save();

        ctx.globalAlpha = this.alpha;

        ctx.beginPath();

        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);

        ctx.fillStyle = this.color;

        ctx.fill();

        ctx.restore();

    }

}


// 6. FIREWORKS ANIMATION
function animateFireworks() {

    ctx.clearRect(
        0,
        0,
        fireworksCanvas.width,
        fireworksCanvas.height
    );


    if (celebrationActive) {

        if (Math.random() < 0.04) {

            fireworks.push(new Firework());

        }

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


    requestAnimationFrame(animateFireworks);

}

animateFireworks();


// 7. CONTINUOUS FIREWORKS SOUND
function startFireworksSound() {

    if (!soundEnabled) return;

    fireworksSound.volume = 0.7;

    fireworksSound.play().catch(() => {

        console.log("Sound playback requires user interaction.");

    });

}


function stopFireworksSound() {

    fireworksSound.pause();

    fireworksSound.currentTime = 0;

}


// Sound button
soundButton.addEventListener("click", function() {

    soundEnabled = !soundEnabled;


    if (soundEnabled && celebrationActive) {

        startFireworksSound();

    } else {

        fireworksSound.pause();

    }


    soundButton.textContent = soundEnabled
        ? "🔊 SOUND ON"
        : "🔇 SOUND OFF";

});


// 8. LIGHTNING EFFECT
function startLightning() {

    const lightning = document.querySelector(".lightning");

    if (!lightning) return;


    function flash() {

        if (!celebrationActive) return;


        lightning.classList.add("flash");


        setTimeout(() => {

            lightning.classList.remove("flash");

        }, 150);


        setTimeout(flash, 2000 + Math.random() * 5000);

    }


    flash();

}


// 9. CONFETTI EFFECT
function createConfetti() {

    const confettiContainer = document.querySelector(".confetti-container");

    if (!confettiContainer) return;


    confettiContainer.innerHTML = "";


    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("span");

        confetti.classList.add("confetti");


        confetti.style.left = Math.random() * 100 + "%";

        confetti.style.animationDelay = Math.random() * 5 + "s";

        confetti.style.animationDuration = 3 + Math.random() * 5 + "s";

        confetti.style.backgroundColor =
            `hsl(${Math.random() * 360}, 100%, 60%)`;


        confettiContainer.appendChild(confetti);

    }

}


// 10. START CELEBRATION
function startCelebration() {

    celebrationActive = true;

    startLightning();

    createConfetti();

    startFireworksSound();


    // Initial fireworks burst
    for (let i = 0; i < 8; i++) {

        setTimeout(() => {

            if (celebrationActive) {

                fireworks.push(new Firework());

            }

        }, i * 300);

    }

}


// 11. REVEAL PERSONALIZED NEW YEAR WISH
function revealWish() {

    const name = nameInput.value.trim();


    if (name === "") {

        alert("Please enter your first name to continue!");

        nameInput.focus();

        return;

    }


    const firstLetter = name.charAt(0).toUpperCase();

    const selectedWish = wishes[firstLetter];


    if (!selectedWish) {

        alert("Please enter a valid name.");

        return;

    }


    // Display visitor's name and personalized greeting
    visitorGreeting.textContent =
        name.toUpperCase() + "! " + selectedWish.greeting;


    wishTitle.textContent = selectedWish.title;

    wishMessage.textContent = selectedWish.message;


    // Switch screens
    welcomeScreen.classList.remove("active");

    celebrationScreen.classList.add("active");


    startCelebration();

}


// Reveal button
revealButton.addEventListener("click", revealWish);


// Allow Enter key to reveal wish
nameInput.addEventListener("keypress", function(event) {

    if (event.key === "Enter") {

        revealWish();

    }

});


// 12. REPLAY BUTTON
replayButton.addEventListener("click", function() {

    celebrationActive = false;

    stopFireworksSound();


    fireworks = [];

    particles = [];


    welcomeScreen.classList.add("active");

    celebrationScreen.classList.remove("active");


    nameInput.value = "";

    nameInput.focus();

});


// 13. CREATE BACKGROUND STARS
function createStars() {

    const starsContainer = document.querySelector(".stars");

    if (!starsContainer) return;


    starsContainer.innerHTML = "";


    for (let i = 0; i < 100; i++) {

        const star = document.createElement("span");

        star.classList.add("star");


        star.style.left = Math.random() * 100 + "%";

        star.style.top = Math.random() * 100 + "%";

        star.style.animationDelay = Math.random() * 3 + "s";


        starsContainer.appendChild(star);

    }

}

createStars();


// 14. INITIAL SOUND BUTTON TEXT
soundButton.textContent = "🔊 SOUND ON";