// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {

    // ===== LOADING SCREEN =====
    const loadingScreen = document.getElementById('loading-screen');

    // Hide loading screen when everything is ready
    window.addEventListener('load', function() {
        setTimeout(function() {
            if (loadingScreen) {
                loadingScreen.classList.add('hidden');
            }
        }, 800);
    });

    // ===== CONFIGURATION - CUSTOMIZE THESE! =====
    // CUSTOMIZE: Change this greeting message
    const greetingText = "Hey Munashe T! You're one of the most amazing people I've ever known! 💖";

    // CUSTOMIZE: Change floating elements if desired
    const floatingElements = ['💖', '✨', '🌸', '💫', '💕'];

    // ===== DOM ELEMENTS =====
    const cursor = document.querySelector('.cursor');
    const sharedMusic = window.parent !== window
        ? window.parent.document.getElementById('bgMusic')
        : null;
    const bgMusic = sharedMusic || document.getElementById('bgMusic');
    const musicToggle = document.getElementById('musicToggle');
    const musicIcon = musicToggle ? musicToggle.querySelector('.music-icon') : null;

    // ===== STATE =====
    let charIndex = 0;

    // ===== CURSOR =====
    if (cursor) {
        document.addEventListener('mousemove', function(e) {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });
    }

    // ===== MUSIC CONTROL =====
    function toggleMusic() {
        if (!bgMusic) return;

        if (bgMusic.paused) {
            bgMusic.play().then(function() {
                if (musicToggle) musicToggle.classList.add('playing');
                if (musicIcon) musicIcon.textContent = '🎵';
                localStorage.setItem('musicPlaying', 'true');
            }).catch(function(err) {
                console.log('Music play failed:', err);
            });
        } else {
            bgMusic.pause();
            if (musicToggle) musicToggle.classList.remove('playing');
            if (musicIcon) musicIcon.textContent = '🔇';
            localStorage.setItem('musicPlaying', 'false');
        }
    }

    if (musicToggle) {
        musicToggle.addEventListener('click', toggleMusic);
    }

    // Try to resume music if it was playing
    if (bgMusic && localStorage.getItem('musicPlaying') === 'true') {
        bgMusic.play().then(function() {
            if (musicToggle) musicToggle.classList.add('playing');
            if (musicIcon) musicIcon.textContent = '🎵';
        }).catch(function() {
            if (musicIcon) musicIcon.textContent = '🔇';
        });
    }

    // ===== TYPING EFFECT =====
    function typeGreeting() {
        const greetingElement = document.querySelector('#birthday-content .greeting');
        if (!greetingElement) return;

        if (charIndex < greetingText.length) {
            greetingElement.textContent += greetingText.charAt(charIndex);
            charIndex++;
            setTimeout(typeGreeting, 100);
        }
    }

    // ===== FLOATING ELEMENTS =====
    function createFloating() {
        const element = document.createElement('div');
        element.className = 'floating';
        element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
        element.style.left = Math.random() * 100 + 'vw';
        element.style.top = Math.random() * 100 + 'vh';
        element.style.fontSize = (Math.random() * 20 + 20) + 'px';
        document.body.appendChild(element);

        gsap.to(element, {
            y: -500,
            x: Math.random() * 100 - 50,
            rotation: Math.random() * 360,
            duration: Math.random() * 5 + 5,
            opacity: 1,
            ease: "none",
            onComplete: function() { element.remove(); }
        });
    }

    // Start floating elements
    setInterval(createFloating, 1000);

    // ===== BIRTHDAY ANIMATIONS =====
    function initBirthdayAnimations() {
        // Title animation
        gsap.to('#birthday-content h1', {
            opacity: 1,
            duration: 1,
            y: 20,
            ease: "bounce.out"
        });

        // Button animation
        gsap.to('#birthday-content .cta-button', {
            opacity: 1,
            duration: 1,
            y: -20,
            ease: "back.out"
        });

        // Start typing effect
        typeGreeting();

        // Button click handler
        const ctaButton = document.querySelector('#birthday-content .cta-button');
        if (ctaButton) {
            ctaButton.addEventListener('click', function() {
                // Start music on first interaction if not playing
                if (bgMusic && bgMusic.paused) {
                    toggleMusic();
                }

                gsap.to('body', {
                    opacity: 0,
                    duration: 1,
                    onComplete: function() {
                        window.location.href = 'wishes.html?autoplay=1';
                    }
                });
            });

            // Hover effects
            ctaButton.addEventListener('mouseenter', function() {
                gsap.to(ctaButton, { scale: 1.1, duration: 0.3 });
            });
            ctaButton.addEventListener('mouseleave', function() {
                gsap.to(ctaButton, { scale: 1, duration: 0.3 });
            });
        }
    }

    initBirthdayAnimations();
});
