// Music control
const sharedMusic = window.parent !== window
    ? window.parent.document.getElementById('bgMusic')
    : null;
const bgMusic = sharedMusic || document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const musicIcon = musicToggle.querySelector('.music-icon');

function toggleMusic() {
    if (bgMusic.paused) {
        bgMusic.play();
        musicToggle.classList.add('playing');
        musicIcon.textContent = '🎵';
        localStorage.setItem('musicPlaying', 'true');
    } else {
        bgMusic.pause();
        musicToggle.classList.remove('playing');
        musicIcon.textContent = '🔇';
        localStorage.setItem('musicPlaying', 'false');
    }
}

musicToggle.addEventListener('click', toggleMusic);

// Check if music was playing on previous page
if (localStorage.getItem('musicPlaying') === 'true') {
    bgMusic.play().then(() => {
        musicToggle.classList.add('playing');
        musicIcon.textContent = '🎵';
    }).catch(() => {
        musicIcon.textContent = '🔇';
    });
}

// ===== CUSTOMIZE: Add your reasons here! =====
// Each reason has:
// - text: The message to display
// - emoji: An emoji shown before the text
// - gif: Animation file to show (optional, use animation-1.gif or animation-2.gif)
const reasons = [
    {
        text: "Because you are one of those people who leave a beautiful mark on someone's life! 🌷",
        emoji: "✨",
        gif: "gifs/flowers.gif"
    },
    {
        text: "Because you deserve to feel appreciated today and every single day! 💐",
        emoji: "💖",
        gif: "gifs/hearts.gif"
    },
    {
        text: "Because meeting you is one of those memories I will always be thankful for! 🥹",
        emoji: "🤍",
        gif: "gifs/memories.gif"
    },
    {
        text: "Because you have a special kind of energy that makes everything feel brighter! ☀️",
        emoji: "🌟",
        gif: "gifs/sunshine.gif"
    },
    {
        text: "Because you deserve all the little things that make life beautiful! 🌸",
        emoji: "🎀",
        gif: "gifs/cute.gif"
    },
    {
        text: "Because your happiness is something I will always wish for! 🦋",
        emoji: "💫",
        gif: "gifs/butterfly.gif"
    },
    {
        text: "Because you have a way of turning simple moments into unforgettable memories! 💕",
        emoji: "🌹",
        gif: "gifs/memories.gif"
    },
    {
        text: "Because the world needs more people with hearts as kind as yours! 🫶",
        emoji: "💝",
        gif: "gifs/teddy-bear.gif"
    },
    {
        text: "Because you deserve a year filled with new adventures and beautiful surprises! 🎁",
        emoji: "🎉",
        gif: "gifs/celebration.gif"
    },
    {
        text: "Because I hope this year brings you closer to every dream you have! 🌈",
        emoji: "🌟",
        gif: "gifs/dreams.gif"
    },
    {
        text: "Because you are stronger and more amazing than you sometimes realise! 💪",
        emoji: "🌻",
        gif: "gifs/sunflower.gif"
    },
    {
        text: "Because you deserve genuine people, peaceful days, and endless reasons to smile! 😊",
        emoji: "🤍",
        gif: "gifs/smile.gif"
    },
    {
        text: "Because some people are unforgettable for all the right reasons, and you are one of them! 🥰",
        emoji: "💫",
        gif: "gifs/hearts.gif"
    },
    {
        text: "Because I hope you never forget how much goodness you bring into this world! 🌍",
        emoji: "🌸",
        gif: "gifs/flowers.gif"
    },
    {
        text: "Because every birthday is another chance for beautiful beginnings! 🎂",
        emoji: "🎊",
        gif: "gifs/birthday.gif"
    },
    {
        text: "Because you deserve to be celebrated in the biggest and sweetest way possible! 🎀",
        emoji: "🎁",
        gif: "gifs/gift.gif"
    },
    {
        text: "Because I hope your heart feels as happy as your birthday deserves! 💗",
        emoji: "🧸",
        gif: "gifs/teddy-bear.gif"
    },
    {
        text: "Because no matter where life takes us, I will always be cheering for your happiness! 🌷",
        emoji: "🤍",
        gif: "gifs/friendship.gif"
    },
    {
        text: "Because you deserve a lifetime of beautiful moments, not just a beautiful birthday! ✨",
        emoji: "🌠",
        gif: "gifs/stars.gif"
    },
    {
        text: "Because today gives me another reason to remind you how wonderful you are! Happy birthday! 🎂💖",
        emoji: "🎉",
        gif: "gifs/celebration.gif"
    }
];

// State management
let currentReasonIndex = 0;
const reasonsContainer = document.getElementById('reasons-container');
const shuffleButton = document.querySelector('.shuffle-button');
const reasonCounter = document.querySelector('.reason-counter');
let isTransitioning = false;
const autoplay = new URLSearchParams(window.location.search).get('autoplay') === '1';
let autoplayTimer;

if (autoplay) shuffleButton.hidden = true;

function goToTimeline() {
    gsap.to('body', {
        opacity: 0,
        duration: 1,
        onComplete: () => {
            window.location.href = `timeline.html${autoplay ? '?autoplay=1' : ''}`;
        }
    });
}

function scheduleNextReason() {
    window.clearTimeout(autoplayTimer);
    autoplayTimer = window.setTimeout(() => {
        if (currentReasonIndex < reasons.length) {
            displayNewReason();
        } else {
            goToTimeline();
        }
    }, 3500);
}

// Create reason card with gif
function createReasonCard(reason) {
    const card = document.createElement('div');
    card.className = 'reason-card';

    const text = document.createElement('div');
    text.className = 'reason-text';
    text.innerHTML = `${reason.emoji} ${reason.text}`;

    const gifOverlay = document.createElement('div');
    gifOverlay.className = 'gif-overlay';
    gifOverlay.innerHTML = `<img src="${reason.gif}" alt="Celebration">`;

    card.appendChild(text);
    card.appendChild(gifOverlay);

    gsap.from(card, {
        opacity: 0,
        y: 50,
        duration: 0.5,
        ease: "back.out"
    });

    return card;
}

// Display new reason
function displayNewReason() {
    if (isTransitioning) return;
    isTransitioning = true;

    if (currentReasonIndex < reasons.length) {
        const card = createReasonCard(reasons[currentReasonIndex]);
        if (autoplay) {
            reasonsContainer.replaceChildren(card);
        } else {
            reasonsContainer.appendChild(card);
        }

        // Update counter
        reasonCounter.textContent = `Reason ${currentReasonIndex + 1} of ${reasons.length}`;

        currentReasonIndex++;

        if (currentReasonIndex === reasons.length) {
            shuffleButton.textContent = "Continue to Timeline 💫";
            shuffleButton.classList.add('story-mode');
        }

        // Create floating elements
        createFloatingElement();

        setTimeout(() => {
            isTransitioning = false;
            if (autoplay) scheduleNextReason();
        }, 500);
    } else {
        goToTimeline();
    }
}

// Keep the button for visitors who open the wishes page directly.
if (!autoplay) {
    shuffleButton.addEventListener('click', () => {
        if (isTransitioning) return;
        window.clearTimeout(autoplayTimer);
        if (currentReasonIndex >= reasons.length) {
            goToTimeline();
            return;
        }

        gsap.to(shuffleButton, {
            scale: 0.9,
            duration: 0.1,
            yoyo: true,
            repeat: 1
        });
        displayNewReason();
    });
}

if (autoplay) scheduleNextReason();

// Floating elements function
function createFloatingElement() {
    const elements = ['🌸', '✨', '💖', '🦋', '⭐'];
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = elements[Math.floor(Math.random() * elements.length)];
    element.style.left = Math.random() * window.innerWidth + 'px';
    element.style.top = Math.random() * window.innerHeight + 'px';
    element.style.fontSize = (Math.random() * 20 + 10) + 'px';
    document.body.appendChild(element);

    gsap.to(element, {
        y: -500,
        duration: Math.random() * 10 + 10,
        opacity: 0,
        onComplete: () => element.remove()
    });
}

// Custom cursor
const cursor = document.querySelector('.custom-cursor');
document.addEventListener('mousemove', (e) => {
    gsap.to(cursor, {
        x: e.clientX - 15,
        y: e.clientY - 15,
        duration: 0.2
    });
});

// Create initial floating elements
setInterval(createFloatingElement, 2000);
