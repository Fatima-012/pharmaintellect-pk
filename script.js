/**
 * PharmaIntellect Pakistan - Main Script
 */

document.addEventListener('DOMContentLoaded', () => {
    initPreloader();
    initNavigation();
    initPillCursor();
    initMobileRipple();
    initParticles();
    initScrollEffects();
    initStatCounters();
    initForms();
});

/**
 * 1. PRELOADER
 */
function initPreloader() {
    const preloader = document.getElementById('preloader');
    const isFirstSession = !sessionStorage.getItem('visited');

    if (isFirstSession) {
        // Run preloader
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.remove();
                document.body.classList.remove('no-cursor');
            }, 500);
        }, 3000);
        sessionStorage.setItem('visited', 'true');
    } else {
        // Skip preloader
        preloader.remove();
    }
}

/**
 * 2. NAVIGATION & SPA LOGIC
 */
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const navLinks = document.querySelectorAll('.nav-links a, .mobile-nav-links a, .hero-btns a, .logo-link, .read-more');
    const sections = document.querySelectorAll('.page-section');
    const hamburger = document.querySelector('.hamburger');
    const mobileMenu = document.querySelector('.mobile-menu-overlay');
    const scrollProgress = document.getElementById('scroll-progress');

    // Section Switching
    function switchSection(sectionId) {
        sections.forEach(section => {
            section.classList.remove('active');
            if (section.id === sectionId) {
                section.classList.add('active');
                window.scrollTo(0, 0);
            }
        });

        // Update Nav Active State
        document.querySelectorAll('.nav-links a').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${sectionId}`) {
                link.classList.add('active');
            }
        });

        // Close Mobile Menu if open
        mobileMenu.classList.remove('open');
        hamburger.classList.remove('active');
    }

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const sectionId = href.substring(1);
                if (document.getElementById(sectionId)) {
                    switchSection(sectionId);
                }
            }
        });
    });

    // Navbar Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 30) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Scroll Progress Bar
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        scrollProgress.style.width = scrolled + "%";
    });

    // Hamburger Menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        mobileMenu.classList.toggle('open');
    });
}

/**
 * 3. CUSTOM PILL CURSOR
 */
function initPillCursor() {
    const cursor = document.getElementById('pill-cursor');
    const interactiveElements = 'a, button, .feature-card, .blog-card, .career-card, .filter-pill';
    const inputElements = 'input, textarea, select';

    if (!('ontouchstart' in window)) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
        });

        document.querySelectorAll(interactiveElements).forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('active'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('active'));
        });

        document.querySelectorAll(inputElements).forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hidden'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hidden'));
        });
    } else {
        cursor.style.display = 'none';
    }
}

/**
 * 4. MOBILE TAP RIPPLE
 */
function initMobileRipple() {
    if ('ontouchstart' in window) {
        document.addEventListener('touchstart', (e) => {
            const touch = e.touches[0];
            const ripple = document.createElement('div');
            ripple.className = 'ripple';
            ripple.style.left = touch.clientX + 'px';
            ripple.style.top = touch.clientY + 'px';
            document.body.appendChild(ripple);

            setTimeout(() => {
                ripple.remove();
            }, 450);
        });
    }
}

/**
 * 5. BACKGROUND PARTICLES
 */
function initParticles() {
    const canvas = document.getElementById('particles-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    const particleCount = 20;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.init();
        }

        init() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 100;
            this.size = Math.random() * 3 + 1;
            this.speed = Math.random() * 0.5 + 0.2;
            this.color = Math.random() > 0.5 ? '#6B2FD9' : '#00C897';
            this.opacity = Math.random() * 0.25 + 0.1;
        }

        update() {
            this.y -= this.speed;
            if (this.y < -10) {
                this.init();
            }
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fill();
        }
    }

    function createParticles() {
        for (let i = 0; i < particleCount; i++) {
            particles.push(new Particle());
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    createParticles();
    animate();
}

/**
 * 6. SCROLL REVEAL
 */
function initScrollEffects() {
    const reveals = document.querySelectorAll('.reveal');
    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Staggered delay logic
                const parent = entry.target.parentElement;
                if (parent.classList.contains('section-grid') || 
                    parent.classList.contains('career-list') || 
                    parent.classList.contains('stats-grid') ||
                    parent.classList.contains('team-grid')) {
                    
                    const siblings = Array.from(parent.children).filter(el => el.classList.contains('reveal'));
                    const index = siblings.indexOf(entry.target);
                    entry.target.style.transitionDelay = (index * 80) + 'ms';
                }
                
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    reveals.forEach(el => observer.observe(el));
}

/**
 * 7. STAT COUNTERS
 */
function initStatCounters() {
    const stats = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                animateValue(entry.target, 0, target, 1200);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));

    function animateValue(obj, start, end, duration) {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = Math.floor(progress * (end - start) + start);
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
}

/**
 * 8. FORMS
 */
function initForms() {
    // Newsletter Forms
    const newsletterForms = document.querySelectorAll('#newsletter-form, #career-form');
    newsletterForms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = form.querySelector('button');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = '✓ Subscribed!';
            btn.classList.add('success');
            form.reset();
            
            setTimeout(() => {
                btn.innerHTML = originalText;
                btn.classList.remove('success');
            }, 3000);
        });
    });

    // Contact Form
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const btn = document.getElementById('contact-submit');
            const originalText = btn.innerHTML;
            
            btn.innerHTML = 'Sending...';
            btn.disabled = true;
            
            setTimeout(() => {
                btn.innerHTML = '✓ Message Sent!';
                btn.classList.add('success');
                contactForm.reset();
                
                setTimeout(() => {
                    btn.innerHTML = originalText;
                    btn.classList.remove('success');
                    btn.disabled = false;
                }, 3000);
            }, 1500);
        });
    }
}
