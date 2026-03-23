// ============================================
// PORTFOLIO JAVASCRIPT
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide icons
    lucide.createIcons();

    // Initialize all modules
    initParticles();
    initCursorGlow();
    initNavbar();
    initTypewriter();
    initCountUp();
    initScrollReveal();
    initSkillBars();
    initContactForm();
    initTiltEffect();
    initParallaxScroll();
    initMagneticButtons();
    initProjectsCarousel();
});

// ============================================
// PARTICLE SYSTEM
// ============================================
function initParticles() {
    const canvas = document.getElementById('particleCanvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    resize();
    window.addEventListener('resize', resize);

    class Particle {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.3;
            this.speedY = (Math.random() - 0.5) * 0.3;
            this.opacity = Math.random() * 0.4 + 0.1;
            this.fadeSpeed = Math.random() * 0.005 + 0.002;
            this.growing = Math.random() > 0.5;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.growing) {
                this.opacity += this.fadeSpeed;
                if (this.opacity >= 0.5) this.growing = false;
            } else {
                this.opacity -= this.fadeSpeed;
                if (this.opacity <= 0.05) this.growing = true;
            }

            if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
                this.reset();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(184, 155, 71, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Create particles
    const particleCount = Math.min(80, Math.floor((canvas.width * canvas.height) / 15000));
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    function drawConnections() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.08;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(184, 155, 71, ${opacity})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        drawConnections();
        animationId = requestAnimationFrame(animate);
    }

    animate();
}

// ============================================
// CURSOR GLOW
// ============================================
function initCursorGlow() {
    const glow = document.getElementById('cursorGlow');

    if (window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            glow.style.left = e.clientX + 'px';
            glow.style.top = e.clientY + 'px';
        });
    } else {
        glow.style.display = 'none';
    }
}

// ============================================
// NAVBAR
// ============================================
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    const links = navLinks.querySelectorAll('.nav-link');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;

        if (currentScroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        lastScroll = currentScroll;

        // Active link
        updateActiveLink();
    });

    // Mobile toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });

    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                links.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
}

// ============================================
// TYPEWRITER EFFECT
// ============================================
function initTypewriter() {
    const element = document.getElementById('typewriter');
    const texts = [
        'Software Developer',
        'Backend Engineer',
        'Cloud Enthusiast',
        'Problem Solver',
        'DSA Practitioner',
        'Django Developer'
    ];

    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 80;

    function type() {
        const currentText = texts[textIndex];

        if (isDeleting) {
            element.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typeSpeed = 40;
        } else {
            element.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typeSpeed = 80;
        }

        if (!isDeleting && charIndex === currentText.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// ============================================
// COUNT UP ANIMATION
// ============================================
function initCountUp() {
    const counters = document.querySelectorAll('.stat-number');
    let hasAnimated = false;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                counters.forEach(counter => {
                    const target = parseInt(counter.getAttribute('data-count'));
                    animateCounter(counter, target);
                });
            }
        });
    }, { threshold: 0.5 });

    const statsSection = document.querySelector('.hero-stats');
    if (statsSection) {
        observer.observe(statsSection);
    }

    function animateCounter(element, target) {
        let current = 0;
        const increment = target / 60;
        const duration = 2000;
        const step = duration / 60;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                element.textContent = target;
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(current);
            }
        }, step);
    }
}

// ============================================
// SCROLL REVEAL — Enhanced with varied animations
// ============================================
function initScrollReveal() {
    // About cards — alternate left/right
    const aboutCards = document.querySelectorAll('.about-card');
    aboutCards.forEach((el, i) => {
        el.classList.add(i % 2 === 0 ? 'reveal-left' : 'reveal-right');
        el.style.transitionDelay = `${i * 0.12}s`;
    });

    // Skill icon cards — scale in with stagger
    const skillCards = document.querySelectorAll('.skill-icon-card');
    skillCards.forEach((el, i) => {
        el.classList.add('reveal-scale');
        el.style.transitionDelay = `${(i % 6) * 0.08}s`;
    });

    // Project cards — rotate in
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((el, i) => {
        el.classList.add('reveal-rotate');
        el.style.transitionDelay = `${i * 0.15}s`;
    });

    // Timeline items — slide up (default reveal)
    const timelineItems = document.querySelectorAll('.timeline-item');
    timelineItems.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = `${(i % 4) * 0.1}s`;
    });

    // Education cards — blur in
    const eduCards = document.querySelectorAll('.edu-card');
    eduCards.forEach((el, i) => {
        el.classList.add('reveal-blur');
        el.style.transitionDelay = `${i * 0.15}s`;
    });

    // Contact cards — scale
    const contactCards = document.querySelectorAll('.contact-card');
    contactCards.forEach((el, i) => {
        el.classList.add('reveal-scale');
        el.style.transitionDelay = `${i * 0.1}s`;
    });

    // Contact form — blur in
    const contactForm = document.querySelector('.contact-form-wrap');
    if (contactForm) {
        contactForm.classList.add('reveal-blur');
        contactForm.style.transitionDelay = '0.2s';
    }

    // Section headers — default reveal
    const sectionHeaders = document.querySelectorAll('.section-header');
    sectionHeaders.forEach(el => {
        el.classList.add('reveal');
    });

    // Observe all reveal elements
    const allRevealEls = document.querySelectorAll(
        '.reveal, .reveal-left, .reveal-right, .reveal-scale, .reveal-rotate, .reveal-blur'
    );

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, {
        threshold: 0.08,
        rootMargin: '0px 0px -60px 0px'
    });

    allRevealEls.forEach(el => observer.observe(el));
}

// ============================================
// SKILL BARS ANIMATION
// ============================================
function initSkillBars() {
    const skillTags = document.querySelectorAll('.skill-tag');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');
            }
        });
    }, {
        threshold: 0.3
    });

    skillTags.forEach(tag => observer.observe(tag));
}

// ============================================
// CONTACT FORM
// ============================================
function initContactForm() {
    const form = document.getElementById('contactForm');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const btn = form.querySelector('.btn-submit');
        const originalContent = btn.innerHTML;

        // Simulate sending
        btn.innerHTML = '<span>Sending...</span>';
        btn.style.opacity = '0.7';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = '<span>Message Sent! ✓</span>';
            btn.style.opacity = '1';
            btn.style.background = 'linear-gradient(135deg, #b89b47 0%, #9e8238 100%)';

            form.reset();

            setTimeout(() => {
                btn.innerHTML = originalContent;
                btn.style.background = '';
                btn.disabled = false;
                lucide.createIcons();
            }, 3000);
        }, 1500);
    });
}

// ============================================
// 3D TILT EFFECT — Code window
// ============================================
function initTiltEffect() {
    const codeWindow = document.querySelector('.code-window');
    if (!codeWindow || window.matchMedia('(pointer: coarse)').matches) return;

    const heroVisual = document.querySelector('.hero-visual');
    if (!heroVisual) return;

    heroVisual.addEventListener('mousemove', (e) => {
        const rect = heroVisual.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        codeWindow.style.transform = `perspective(800px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
        codeWindow.style.transition = 'transform 0.1s ease';
    });

    heroVisual.addEventListener('mouseleave', () => {
        codeWindow.style.transform = 'perspective(800px) rotateY(0deg) rotateX(0deg)';
        codeWindow.style.transition = 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)';
    });
}

// ============================================
// PARALLAX SCROLL — Section headers
// ============================================
function initParallaxScroll() {
    const sections = document.querySelectorAll('.section-header');
    if (!sections.length) return;

    let ticking = false;

    window.addEventListener('scroll', () => {
        if (!ticking) {
            requestAnimationFrame(() => {
                sections.forEach(header => {
                    const rect = header.getBoundingClientRect();
                    const windowH = window.innerHeight;
                    if (rect.top < windowH && rect.bottom > 0) {
                        const progress = (windowH - rect.top) / (windowH + rect.height);
                        const yOffset = (progress - 0.5) * -20;
                        header.style.transform = `translateY(${yOffset}px)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    });
}

// ============================================
// MAGNETIC BUTTONS
// ============================================
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn');
    if (window.matchMedia('(pointer: coarse)').matches) return;

    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            btn.style.transform = `translate(${x * 0.15}px, ${y * 0.15}px)`;
            btn.style.transition = 'transform 0.2s ease';
        });

        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0, 0)';
            btn.style.transition = 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1)';
        });
    });
}

// ============================================
// PROJECTS CAROUSEL (Enhanced)
// ============================================
function initProjectsCarousel() {
    const track = document.getElementById('projectsTrack');
    const slides = Array.from(track.querySelectorAll('.project-card'));
    const nextBtn = document.getElementById('nextProject');
    const prevBtn = document.getElementById('prevProject');
    const indicatorsContainer = document.getElementById('carouselIndicators');

    let currentIndex = 0;
    let isAnimating = false;

    // Create indicators
    slides.forEach((_, i) => {
        const indicator = document.createElement('div');
        indicator.classList.add('indicator');
        if (i === 0) indicator.classList.add('active');
        indicator.addEventListener('click', () => goToSlide(i));
        indicatorsContainer.appendChild(indicator);
    });

    const indicators = Array.from(indicatorsContainer.children);

    // Animate slide content entrance
    function animateSlideContent(slideIndex) {
        const slide = slides[slideIndex];
        if (!slide) return;

        const info = slide.querySelector('.project-info');
        if (!info) return;

        const elements = [
            info.querySelector('.project-meta'),
            info.querySelector('.project-title'),
            info.querySelector('.project-description'),
            info.querySelector('.project-tech')
        ].filter(Boolean);

        // Reset and animate each element
        elements.forEach((el, i) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'none';

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    el.style.transition = `opacity 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${i * 0.1}s`;
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                });
            });
        });

        // Animate the image
        const img = slide.querySelector('.project-image-content');
        if (img) {
            img.style.opacity = '0';
            img.style.transform = 'translate(-50%, -40%) scale(0.95)';
            img.style.transition = 'none';

            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    img.style.transition = 'opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.15s, transform 0.8s cubic-bezier(0.22, 1, 0.36, 1) 0.15s';
                    img.style.opacity = '1';
                    img.style.transform = 'translate(-50%, -50%)';
                });
            });
        }
    }

    function updateCarousel(animate = true) {
        const slideWidth = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${currentIndex * slideWidth}px)`;

        // Update indicators
        indicators.forEach((ind, i) => {
            ind.classList.toggle('active', i === currentIndex);
        });

        // Update buttons state with smooth transitions
        prevBtn.style.opacity = currentIndex === 0 ? '0.3' : '1';
        prevBtn.style.pointerEvents = currentIndex === 0 ? 'none' : 'auto';
        nextBtn.style.opacity = currentIndex === slides.length - 1 ? '0.3' : '1';
        nextBtn.style.pointerEvents = currentIndex === slides.length - 1 ? 'none' : 'auto';

        // Trigger content animation
        if (animate) {
            isAnimating = true;
            animateSlideContent(currentIndex);
            setTimeout(() => { isAnimating = false; }, 800);
        }
    }

    function goToSlide(index) {
        if (index === currentIndex || isAnimating) return;
        currentIndex = index;
        updateCarousel();
    }

    nextBtn.addEventListener('click', () => {
        if (currentIndex < slides.length - 1 && !isAnimating) {
            currentIndex++;
            updateCarousel();
        }
    });

    prevBtn.addEventListener('click', () => {
        if (currentIndex > 0 && !isAnimating) {
            currentIndex--;
            updateCarousel();
        }
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        const projectsSection = document.getElementById('projects');
        if (!projectsSection) return;
        const rect = projectsSection.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;

        if (isVisible) {
            if (e.key === 'ArrowRight' && currentIndex < slides.length - 1 && !isAnimating) {
                currentIndex++;
                updateCarousel();
            } else if (e.key === 'ArrowLeft' && currentIndex > 0 && !isAnimating) {
                currentIndex--;
                updateCarousel();
            }
        }
    });

    // Touch/Swipe support
    let touchStartX = 0;
    let touchEndX = 0;
    const swipeThreshold = 50;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0 && currentIndex < slides.length - 1 && !isAnimating) {
                currentIndex++;
                updateCarousel();
            } else if (diff < 0 && currentIndex > 0 && !isAnimating) {
                currentIndex--;
                updateCarousel();
            }
        }
    }, { passive: true });

    // Handle Resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => updateCarousel(false), 100);
    });

    // Initial state (with entrance animation)
    updateCarousel(true);
}

// ============================================
// SMOOTH SCROLL (FALLBACK)
// ============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
