// ==================== LOGIN AUTHENTICATION ====================
const VALID_EMAIL = "NSforever@gmail.com";
const VALID_PASSWORD = "Snehal>anything";

// Check if already logged in (session storage)
document.addEventListener('DOMContentLoaded', function() {
    const isLoggedIn = sessionStorage.getItem('loveWebsiteLoggedIn');
    
    if (isLoggedIn === 'true') {
        hideLoginShowContent();
    } else {
        initLoginPage();
    }
});

function initLoginPage() {
    createLoginParticles();
    
    const loginForm = document.getElementById('loginForm');
    const errorMessage = document.getElementById('errorMessage');
    
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;
        
        if (email === VALID_EMAIL && password === VALID_PASSWORD) {
            // Successful login
            sessionStorage.setItem('loveWebsiteLoggedIn', 'true');
            
            const loginBox = document.querySelector('.login-box');
            loginBox.classList.add('login-success');
            
            // Create success heart explosion
            createLoginSuccessEffect();
            
            setTimeout(() => {
                hideLoginShowContent();
            }, 1000);
        } else {
            // Failed login
            errorMessage.textContent = '💔 Invalid credentials. Ask Naman for the magic words!';
            errorMessage.style.animation = 'none';
            setTimeout(() => {
                errorMessage.style.animation = 'shake 0.5s ease-in-out';
            }, 10);
            
            // Shake the login box
            const loginBox = document.querySelector('.login-box');
            loginBox.style.animation = 'none';
            setTimeout(() => {
                loginBox.style.animation = 'shake 0.5s ease-in-out';
            }, 10);
        }
    });
}

function hideLoginShowContent() {
    const loginOverlay = document.getElementById('loginOverlay');
    const mainContent = document.getElementById('mainContent');
    
    loginOverlay.classList.add('hidden');
    mainContent.classList.add('visible');
    
    // Initialize main website features
    setTimeout(() => {
        initMainWebsite();
    }, 500);
}

function createLoginParticles() {
    const container = document.getElementById('loginParticles');
    const particles = ['❤️', '💕', '💖', '💗', '✨', '💫', '🌟'];
    
    function createParticle() {
        const particle = document.createElement('div');
        particle.className = 'login-particle';
        particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
        particle.style.left = Math.random() * 100 + 'vw';
        particle.style.animationDuration = (Math.random() * 15 + 15) + 's';
        particle.style.fontSize = (Math.random() * 15 + 15) + 'px';
        particle.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(particle);
        
        setTimeout(() => {
            particle.remove();
        }, 30000);
    }
    
    // Create initial particles
    for(let i = 0; i < 20; i++) {
        setTimeout(createParticle, i * 200);
    }
    
    // Continue creating particles
    setInterval(createParticle, 1500);
}

function createLoginSuccessEffect() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '✨', '🌟'];
    
    for(let i = 0; i < 50; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.left = '50%';
            heart.style.top = '50%';
            heart.style.fontSize = (15 + Math.random() * 30) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '10001';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            document.body.appendChild(heart);
            
            const angle = (Math.PI * 2 * i) / 50;
            const velocity = 150 + Math.random() * 200;
            
            heart.animate([
                { 
                    transform: 'translate(-50%, -50%) scale(0)', 
                    opacity: 1 
                },
                { 
                    transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(1.5)`, 
                    opacity: 0 
                }
            ], {
                duration: 1500,
                easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
            }).onfinish = () => heart.remove();
        }, i * 20);
    }
}

// ==================== MAIN WEBSITE INITIALIZATION ====================
function initMainWebsite() {
    createFloatingHearts();
    initScrollAnimations();
    initHeartButtons();
    initCounterAnimation();
    initMusicToggle();
    initSparkleEffect();
    initParallaxEffect();
    initLetterAnimation();
}

// Create Floating Hearts Background
function createFloatingHearts() {
    const container = document.getElementById('floatingHearts');
    if (!container) return;
    
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '🌸', '✨', '💫'];
    
    function createHeart() {
        const heart = document.createElement('div');
        heart.className = 'floating-heart';
        heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        heart.style.left = Math.random() * 100 + 'vw';
        heart.style.animationDuration = (Math.random() * 12 + 12) + 's';
        heart.style.fontSize = (Math.random() * 20 + 15) + 'px';
        heart.style.animationDelay = Math.random() * 5 + 's';
        container.appendChild(heart);
        
        setTimeout(() => {
            heart.remove();
        }, 25000);
    }
    
    // Create initial hearts
    for(let i = 0; i < 20; i++) {
        setTimeout(createHeart, i * 250);
    }
    
    // Continue creating hearts
    setInterval(createHeart, 1800);
}

// Scroll Animations with enhanced effects
function initScrollAnimations() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger particle hearts on moment cards
                if(entry.target.classList.contains('moment-card')) {
                    createMomentParticles(entry.target);
                    
                    // Add staggered animation to children
                    const children = entry.target.querySelectorAll('.moment-content > *');
                    children.forEach((child, index) => {
                        child.style.animation = `fadeInUp 0.6s ease-out ${index * 0.15}s both`;
                    });
                }
            }
        });
    }, observerOptions);
    
    // Observe moment cards
    document.querySelectorAll('.moment-card').forEach(card => {
        observer.observe(card);
    });
    
    // Observe other sections
    document.querySelectorAll('.letter-container, .counter-item, .message-box').forEach(el => {
        observer.observe(el);
    });
}

// Create particles when moment card appears
function createMomentParticles(card) {
    const hearts = ['❤️', '💕', '💖', '✨'];
    const rect = card.getBoundingClientRect();
    
    for(let i = 0; i < 8; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.className = 'particle-heart';
            particle.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            particle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            particle.style.top = (rect.top + window.scrollY + Math.random() * rect.height) + 'px';
            particle.style.fontSize = (15 + Math.random() * 15) + 'px';
            document.body.appendChild(particle);
            
            setTimeout(() => particle.remove(), 2500);
        }, i * 80);
    }
}

// Heart Buttons Interaction with enhanced effects
function initHeartButtons() {
    const heartButtons = document.querySelectorAll('.heart-btn');
    const messageBox = document.querySelector('.message-box');
    const messageText = document.getElementById('messageText');
    const messageHearts = document.querySelector('.message-hearts');
    
    heartButtons.forEach((btn, index) => {
        // Add ripple effect on hover
        btn.addEventListener('mouseenter', function() {
            createRippleEffect(this);
        });
        
        btn.addEventListener('click', function() {
            const message = this.getAttribute('data-message');
            
            // Create explosion of hearts
            createHeartExplosion(this);
            
            // Update message with typewriter effect
            messageBox.classList.remove('show');
            
            setTimeout(() => {
                messageText.textContent = '"' + message + '"';
                messageHearts.innerHTML = '💖💕💗';
                messageBox.classList.add('show');
                
                // Animate hearts in message box
                animateMessageHearts(messageHearts);
                
                // Create floating hearts around message
                createMessageFloatingHearts(messageBox);
            }, 350);
            
            // Add pressed effect with bounce
            this.style.transform = 'scale(0.85)';
            setTimeout(() => {
                this.style.transform = '';
            }, 200);
        });
    });
}

function createRippleEffect(element) {
    const ripple = document.createElement('div');
    ripple.style.position = 'absolute';
    ripple.style.width = '10px';
    ripple.style.height = '10px';
    ripple.style.background = 'rgba(212, 114, 140, 0.4)';
    ripple.style.borderRadius = '50%';
    ripple.style.top = '50%';
    ripple.style.left = '50%';
    ripple.style.transform = 'translate(-50%, -50%)';
    ripple.style.pointerEvents = 'none';
    element.appendChild(ripple);
    
    ripple.animate([
        { transform: 'translate(-50%, -50%) scale(0)', opacity: 1 },
        { transform: 'translate(-50%, -50%) scale(15)', opacity: 0 }
    ], {
        duration: 800,
        easing: 'ease-out'
    }).onfinish = () => ripple.remove();
}

// Create Heart Explosion Animation
function createHeartExplosion(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💕', '✨', '💫'];
    const colors = ['#8b2252', '#a0306f', '#d4728c', '#d4af37'];
    
    // Create heart particles
    for(let i = 0; i < 25; i++) {
        const particle = document.createElement('div');
        particle.style.position = 'fixed';
        particle.style.left = centerX + 'px';
        particle.style.top = centerY + 'px';
        particle.style.fontSize = (18 + Math.random() * 22) + 'px';
        particle.style.pointerEvents = 'none';
        particle.style.zIndex = '1000';
        particle.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
        document.body.appendChild(particle);
        
        const angle = (Math.PI * 2 * i) / 25;
        const velocity = 120 + Math.random() * 180;
        const destX = Math.cos(angle) * velocity;
        const destY = Math.sin(angle) * velocity;
        
        particle.animate([
            { 
                transform: 'translate(-50%, -50%) scale(0) rotate(0deg)', 
                opacity: 1 
            },
            { 
                transform: `translate(${destX}px, ${destY}px) scale(1.2) rotate(${Math.random() * 360}deg)`, 
                opacity: 0 
            }
        ], {
            duration: 1200 + Math.random() * 600,
            easing: 'cubic-bezier(0.25, 0.46, 0.45, 0.94)'
        }).onfinish = () => particle.remove();
    }
    
    // Create sparkles
    for(let i = 0; i < 15; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = (centerX + (Math.random() - 0.5) * 120) + 'px';
        sparkle.style.top = (centerY + (Math.random() - 0.5) * 120) + 'px';
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];
        sparkle.style.width = (5 + Math.random() * 8) + 'px';
        sparkle.style.height = sparkle.style.width;
        document.body.appendChild(sparkle);
        
        setTimeout(() => sparkle.remove(), 1000);
    }
    
    // Create shockwave
    const shockwave = document.createElement('div');
    shockwave.style.position = 'fixed';
    shockwave.style.left = centerX + 'px';
    shockwave.style.top = centerY + 'px';
    shockwave.style.width = '10px';
    shockwave.style.height = '10px';
    shockwave.style.border = '3px solid rgba(212, 114, 140, 0.6)';
    shockwave.style.borderRadius = '50%';
    shockwave.style.pointerEvents = 'none';
    shockwave.style.zIndex = '999';
    document.body.appendChild(shockwave);
    
    shockwave.animate([
        { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
        { transform: 'translate(-50%, -50%) scale(20)', opacity: 0 }
    ], {
        duration: 800,
        easing: 'ease-out'
    }).onfinish = () => shockwave.remove();
}

// Animate message hearts
function animateMessageHearts(container) {
    container.innerHTML = '';
    const hearts = ['💖', '💕', '💗'];
    
    hearts.forEach((heart, index) => {
        const span = document.createElement('span');
        span.textContent = heart;
        span.style.display = 'inline-block';
        span.style.animation = `bounceIn 0.5s ease-out ${index * 0.15}s both`;
        container.appendChild(span);
    });
}

function createMessageFloatingHearts(messageBox) {
    const rect = messageBox.getBoundingClientRect();
    const hearts = ['💕', '💖', '✨'];
    
    for(let i = 0; i < 6; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.left = (rect.left + Math.random() * rect.width) + 'px';
            heart.style.top = (rect.bottom - 20) + 'px';
            heart.style.fontSize = '20px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '1001';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            document.body.appendChild(heart);
            
            heart.animate([
                { transform: 'translateY(0) scale(1)', opacity: 1 },
                { transform: 'translateY(-100px) scale(0.5)', opacity: 0 }
            ], {
                duration: 2000,
                easing: 'ease-out'
            }).onfinish = () => heart.remove();
        }, i * 200);
    }
}

// Counter Animation with enhanced effects
function initCounterAnimation() {
    const counters = document.querySelectorAll('.counter-number');
    let animated = false;
    
    function animateCounters() {
        counters.forEach((counter, index) => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2500;
            const start = 0;
            const startTime = performance.now();
            
            // Add delay per counter
            setTimeout(() => {
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    
                    // Easing function
                    const easeOutQuart = 1 - Math.pow(1 - progress, 4);
                    const current = Math.floor(start + (target - start) * easeOutQuart);
                    
                    counter.textContent = current.toLocaleString();
                    
                    if(progress < 1) {
                        requestAnimationFrame(updateCounter);
                    } else {
                        // Add glow effect when complete
                        counter.style.animation = 'pulse 1s ease-in-out 3';
                    }
                }
                
                requestAnimationFrame(updateCounter);
            }, index * 200);
        });
    }
    
    const counterSection = document.getElementById('counter');
    const observer = new IntersectionObserver((entries) => {
        if(entries[0].isIntersecting && !animated) {
            animated = true;
            animateCounters();
        }
    }, { threshold: 0.4 });
    
    if(counterSection) {
        observer.observe(counterSection);
    }
}

// Music Toggle
function initMusicToggle() {
    const musicToggle = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');
    
    if (!musicToggle || !bgMusic) return;
    
    let isPlaying = false;
    
    musicToggle.addEventListener('click', function() {
        if(isPlaying) {
            bgMusic.pause();
            this.classList.remove('playing');
            this.querySelector('.music-icon').textContent = '🎵';
        } else {
            bgMusic.play().catch(e => console.log('Audio play failed:', e));
            this.classList.add('playing');
            this.querySelector('.music-icon').textContent = '🎶';
        }
        isPlaying = !isPlaying;
        
        // Create music note particles
        createMusicParticles(this);
    });
}

function createMusicParticles(element) {
    const rect = element.getBoundingClientRect();
    const notes = ['🎵', '🎶', '♪', '♫', '✨'];
    
    for(let i = 0; i < 8; i++) {
        setTimeout(() => {
            const note = document.createElement('div');
            note.style.position = 'fixed';
            note.style.left = rect.left + rect.width/2 + 'px';
            note.style.top = rect.top + 'px';
            note.style.fontSize = '20px';
            note.style.pointerEvents = 'none';
            note.style.zIndex = '1001';
            note.innerHTML = notes[Math.floor(Math.random() * notes.length)];
            document.body.appendChild(note);
            
            const angle = -Math.PI/2 + (Math.random() - 0.5) * Math.PI/2;
            const velocity = 80 + Math.random() * 60;
            
            note.animate([
                { transform: 'translate(-50%, -50%) scale(1)', opacity: 1 },
                { transform: `translate(${Math.cos(angle) * velocity}px, ${Math.sin(angle) * velocity}px) scale(0)`, opacity: 0 }
            ], {
                duration: 1500,
                easing: 'ease-out'
            }).onfinish = () => note.remove();
        }, i * 100);
    }
}

// Sparkle Effect on Mouse Move
function initSparkleEffect() {
    let lastSparkle = 0;
    
    document.addEventListener('mousemove', function(e) {
        const now = Date.now();
        if(now - lastSparkle > 80) {
            if(Math.random() > 0.6) {
                const sparkle = document.createElement('div');
                sparkle.className = 'sparkle';
                sparkle.style.left = e.clientX + 'px';
                sparkle.style.top = e.clientY + 'px';
                sparkle.style.background = `hsl(${330 + Math.random() * 40}, 70%, 55%)`;
                sparkle.style.width = (4 + Math.random() * 6) + 'px';
                sparkle.style.height = sparkle.style.width;
                document.body.appendChild(sparkle);
                
                setTimeout(() => sparkle.remove(), 1000);
            }
            lastSparkle = now;
        }
    });
}

// Parallax Effect
function initParallaxEffect() {
    const hero = document.querySelector('.hero-content');
    const heroSection = document.querySelector('.hero');
    
    if (!hero || !heroSection) return;
    
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroHeight = heroSection.offsetHeight;
        
        if(scrolled < heroHeight) {
            hero.style.transform = `translateY(${scrolled * 0.35}px)`;
            hero.style.opacity = 1 - (scrolled / heroHeight);
        }
    });
}

// Letter Animation
function initLetterAnimation() {
    const envelope = document.querySelector('.envelope');
    
    if (!envelope) return;
    
    envelope.addEventListener('mouseenter', function() {
        const particles = ['💌', '💕', '✨'];
        const rect = this.getBoundingClientRect();
        
        for(let i = 0; i < 5; i++) {
            setTimeout(() => {
                const particle = document.createElement('div');
                particle.style.position = 'fixed';
                particle.style.left = (rect.left + Math.random() * rect.width) + 'px';
                particle.style.top = (rect.top + Math.random() * rect.height) + 'px';
                particle.style.fontSize = '18px';
                particle.style.pointerEvents = 'none';
                particle.style.zIndex = '100';
                particle.innerHTML = particles[Math.floor(Math.random() * particles.length)];
                document.body.appendChild(particle);
                
                particle.animate([
                    { transform: 'translateY(0) scale(1)', opacity: 1 },
                    { transform: 'translateY(-60px) scale(0.5)', opacity: 0 }
                ], {
                    duration: 1200,
                    easing: 'ease-out'
                }).onfinish = () => particle.remove();
            }, i * 100);
        }
    });
}

// Calculate days since start date
function calculateDaysTogether() {
    const startDate = new Date('2023-01-30');
    const today = new Date();
    const diffTime = Math.abs(today - startDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
}

// Update counter targets dynamically
document.addEventListener('DOMContentLoaded', function() {
    setTimeout(() => {
        const daysTogether = calculateDaysTogether();
        const hoursTogether = daysTogether * 24;
        
        const counters = document.querySelectorAll('.counter-number');
        counters.forEach(counter => {
            const label = counter.nextElementSibling ? counter.nextElementSibling.textContent : '';
            if(label.includes('Days')) {
                counter.setAttribute('data-target', daysTogether);
            } else if(label.includes('Hours')) {
                counter.setAttribute('data-target', hoursTogether);
            }
        });
    }, 100);
});

// Easter Egg: Konami Code
let konamiCode = [];
const konamiPattern = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

document.addEventListener('keydown', function(e) {
    konamiCode.push(e.key);
    konamiCode = konamiCode.slice(-10);
    
    if(JSON.stringify(konamiCode) === JSON.stringify(konamiPattern)) {
        triggerLoveExplosion();
    }
});

function triggerLoveExplosion() {
    const hearts = ['❤️', '💕', '💖', '💗', '💓', '💝', '💘', '💕', '🌸', '✨', '💫', '🌟'];
    
    for(let i = 0; i < 150; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.style.position = 'fixed';
            heart.style.left = Math.random() * window.innerWidth + 'px';
            heart.style.top = Math.random() * window.innerHeight + 'px';
            heart.style.fontSize = (25 + Math.random() * 45) + 'px';
            heart.style.pointerEvents = 'none';
            heart.style.zIndex = '9999';
            heart.innerHTML = hearts[Math.floor(Math.random() * hearts.length)];
            document.body.appendChild(heart);
            
            heart.animate([
                { opacity: 1, transform: 'scale(0) rotate(0deg)' },
                { opacity: 1, transform: 'scale(1.5) rotate(180deg)' },
                { opacity: 0, transform: 'scale(2) rotate(360deg)' }
            ], {
                duration: 2500,
                easing: 'ease-out'
            }).onfinish = () => heart.remove();
        }, i * 40);
    }
}

// Touch support for mobile
document.querySelectorAll('.heart-btn').forEach(btn => {
    btn.addEventListener('touchstart', function(e) {
        e.preventDefault();
        this.click();
    });
});

// Smooth scroll for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Page visibility - pause animations when hidden
document.addEventListener('visibilitychange', function() {
    const floatingHearts = document.querySelectorAll('.floating-heart');
    if(document.hidden) {
        floatingHearts.forEach(heart => {
            heart.style.animationPlayState = 'paused';
        });
    } else {
        floatingHearts.forEach(heart => {
            heart.style.animationPlayState = 'running';
        });
    }
});

// Add CSS for bounceIn animation dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes bounceIn {
        0% { opacity: 0; transform: scale(0.3); }
        50% { transform: scale(1.05); }
        70% { transform: scale(0.9); }
        100% { opacity: 1; transform: scale(1); }
    }
`;
document.head.appendChild(style);

console.log('💕 Made with love for Snehal by Naman 💕');
console.log('🔐 Login credentials: Ask Naman for the magic words!');
