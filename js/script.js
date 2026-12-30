/* ==========================================
   PHILIPS NEW YEAR EXPERIENCE
========================================== */

function initializeNewYearExperience() {

    // ==========================================
    // 1. WEBSITE ELEMENTS
    // ==========================================

    const welcomeScreen = document.getElementById("welcomeScreen");
    const celebrationScreen = document.getElementById("celebrationScreen");

    const nameForm = document.getElementById("nameForm");
    const visitorName = document.getElementById("visitorName");

    const visitorGreeting = document.getElementById("visitorGreeting");

    const wishTitle = document.getElementById("wishTitle");
    const wishMessage = document.getElementById("wishMessage");

    const errorMessage = document.getElementById("errorMessage");

    const againButton = document.getElementById("againButton");
    const soundButton = document.getElementById("soundButton");

    const fireworksSound = document.getElementById("fireworksSound");

    // Check required HTML elements
    if (
        !welcomeScreen ||
        !celebrationScreen ||
        !nameForm ||
        !visitorName ||
        !visitorGreeting ||
        !wishTitle ||
        !wishMessage ||
        !errorMessage
    ) {
        console.error("One or more required HTML elements are missing.");
        return;
    }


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
    // 3. FIREWORKS VARIABLES
    // ==========================================

    const canvas = document.getElementById("fireworks");
    const ctx = canvas ? canvas.getContext("2d") : null;

    let fireworks = [];
    let particles = [];

    let celebrationActive = false;
    let soundEnabled = true;

    let lightningTimer;
    let soundStopTimer;


    // ==========================================
    // 4. CAPTURE NAME AND DISPLAY PERSONALIZED WISH
    // ==========================================

    function revealWish(event) {

        if (event) {
            event.preventDefault();
        }

        const name = visitorName.value.trim().normalize("NFC");

        // Check for empty name
        if (name === "") {

            errorMessage.textContent = "Please enter your first name!";
            visitorName.focus();

            return;
        }

        // Validate the name
        if (!/^[\p{L}][\p{L}\s'-]*$/u.test(name)) {

            errorMessage.textContent = "Please enter a valid first name.";
            visitorName.focus();

            return;
        }

        // Get the first letter of the name
        const firstLetter = name.charAt(0).toLocaleUpperCase();

        // Select the greeting that belongs to that letter
        const selectedWish = wishes[firstLetter];

        if (!selectedWish) {

            errorMessage.textContent = "Please enter a name beginning with A-Z.";
            visitorName.focus();

            return;
        }

        // Display visitor's name
        visitorGreeting.textContent = name.toLocaleUpperCase() + ",";

        visitorGreeting.style.display = "block";
        visitorGreeting.style.visibility = "visible";
        visitorGreeting.style.opacity = "1";

        // Display personalized greeting
        wishTitle.textContent = selectedWish.title;
        wishMessage.textContent = selectedWish.message;

        // Clear error message
        errorMessage.textContent = "";

        // Switch screens
        welcomeScreen.classList.remove("active");
        celebrationScreen.classList.add("active");

        // Start celebration
        startCelebration();

    }


    // Submit form when button is clicked
    nameForm.addEventListener("submit", revealWish);


    // ==========================================
    // 5. FIREWORKS CANVAS
    // ==========================================

    function resizeCanvas() {

        if (!canvas || !ctx) return;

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


    // ==========================================
    // 6. FIREWORK CLASS
    // ==========================================

    class Firework {

        constructor() {

            this.x = Math.random() * window.innerWidth;
            this.y = window.innerHeight;

            this.targetY = Math.random() * window.innerHeight * 0.55 + 40;

            this.speed = 5 + Math.random() * 4;

            this.colour = fireworkColours[
                Math.floor(Math.random() * fireworkColours.length)
            ];

            this.exploded = false;

        }


        update() {

            this.y -= this.speed;

            if (this.y <= this.targetY && !this.exploded) {

                this.exploded = true;

                explode(this.x, this.y, this.colour);

            }

        }


        draw() {

            if (!ctx || this.exploded) return;

            ctx.beginPath();

            ctx.arc(this.x, this.y, 3, 0, Math.PI * 2);

            ctx.fillStyle = this.colour;

            ctx.shadowBlur = 15;
            ctx.shadowColor = this.colour;

            ctx.fill();

            ctx.shadowBlur = 0;

        }

    }


    // ==========================================
    // 7. PARTICLE CLASS
    // ==========================================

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

            if (!ctx) return;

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


    // ==========================================
    // 8. FIREWORK EXPLOSION
    // ==========================================

    function explode(x, y, colour) {

        for (let i = 0; i < 100; i++) {

            particles.push(new Particle(x, y, colour));

        }

    }


    // ==========================================
    // 9. ANIMATE FIREWORKS
    // ==========================================

    function animateFireworks() {

        if (!canvas || !ctx) return;

        requestAnimationFrame(animateFireworks);

        ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

        if (celebrationActive && Math.random() < 0.09 && fireworks.length < 12) {

            fireworks.push(new Firework());

        }

        for (let i = fireworks.length - 1; i >= 0; i--) {

            const firework = fireworks[i];

            firework.update();
            firework.draw();

            if (firework.exploded) {

                fireworks.splice(i, 1);

            }

        }

        for (let i = particles.length - 1; i >= 0; i--) {

            const particle = particles[i];

            particle.update();
            particle.draw();

            if (particle.alpha <= 0) {

                particles.splice(i, 1);

            }

        }

    }


    animateFireworks();


    // ==========================================
    // 10. LIGHTNING EFFECT
    // ==========================================

    function startLightning() {

        clearTimeout(lightningTimer);

        function flash() {

            if (!celebrationActive) return;

            const lightning = document.getElementById("lightning");

            if (!lightning) return;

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
    // 11. CONFETTI
    // ==========================================

    function createConfetti() {

        const container = document.getElementById("confetti");

        if (!container) return;

        container.innerHTML = "";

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

            setTimeout(function() {
                piece.remove();
            }, 10000);

        }

    }


    // ==========================================
    // 12. FIREWORKS SOUND - 15 SECONDS ONLY
    // ==========================================

    function startFireworksSound() {

        if (!soundEnabled || !fireworksSound) return;

        // Clear any previous sound timer
        clearTimeout(soundStopTimer);

        // Start sound from the beginning
        fireworksSound.pause();
        fireworksSound.currentTime = 0;

        // Disable looping
        fireworksSound.loop = false;

        // Set sound volume
        fireworksSound.volume = 0.7;

        // Play fireworks sound
        fireworksSound.play().then(function() {

            // Stop sound automatically after 15 seconds
            soundStopTimer = setTimeout(function() {

                stopFireworksSound();

            }, 15000);

        }).catch(function(error) {

            console.log("Sound playback could not start:", error);

        });

    }


    function stopFireworksSound() {

        if (!fireworksSound) return;

        // Cancel the countdown
        clearTimeout(soundStopTimer);

        // Stop the sound
        fireworksSound.pause();

        fireworksSound.currentTime = 0;

    }


    // ==========================================
    // 13. START CELEBRATION
    // ==========================================

    function startCelebration() {

        celebrationActive = true;

        startLightning();

        createConfetti();

        // Play fireworks sound for 15 seconds
        startFireworksSound();

        // Opening fireworks burst
        for (let i = 0; i < 8; i++) {

            setTimeout(function() {

                if (celebrationActive) {

                    fireworks.push(new Firework());

                }

            }, i * 300);

        }

    }


    // ==========================================
    // 14. SOUND CONTROL BUTTON
    // ==========================================

    if (soundButton) {

        soundButton.textContent = "🔊 SOUND ON";

        soundButton.addEventListener("click", function() {

            soundEnabled = !soundEnabled;

            if (soundEnabled && celebrationActive) {

                // Turning sound on starts a fresh 15-second playback
                startFireworksSound();

            } else {

                // Turning sound off stops playback immediately
                stopFireworksSound();

            }

            soundButton.textContent = soundEnabled
                ? "🔊 SOUND ON"
                : "🔇 SOUND OFF";

        });

    }


    // ==========================================
    // 15. ANIMATED STARS
    // ==========================================

    function createStars() {

        const container = document.getElementById("stars");

        if (!container) return;

        container.innerHTML = "";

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
    // 16. ANOTHER SURPRISE BUTTON
    // ==========================================

    if (againButton) {

        againButton.addEventListener("click", function() {

            celebrationActive = false;

            // Stop sound and lightning
            stopFireworksSound();

            clearTimeout(lightningTimer);

            // Return to first screen
            celebrationScreen.classList.remove("active");
            welcomeScreen.classList.add("active");

            // Clear previous visitor information
            visitorName.value = "";

            visitorGreeting.textContent = "";
            visitorGreeting.style.display = "none";

            wishTitle.textContent = "YOUR YEAR OF GREATNESS";

            wishMessage.textContent =
                "Your personalised New Year message appears here.";

            errorMessage.textContent = "";

            // Clear fireworks and particles
            fireworks = [];
            particles = [];

            // Clear confetti
            const confettiContainer = document.getElementById("confetti");

            if (confettiContainer) {

                confettiContainer.innerHTML = "";

            }

            // Reset sound button text
            if (soundButton) {

                soundButton.textContent = soundEnabled
                    ? "🔊 SOUND ON"
                    : "🔇 SOUND OFF";

            }

            visitorName.focus();

        });

    }

}


// ==========================================
// 17. LOAD WEBSITE SCRIPT
// ==========================================

if (document.readyState === "loading") {

    document.addEventListener(
        "DOMContentLoaded",
        initializeNewYearExperience
    );

} else {

    initializeNewYearExperience();

}