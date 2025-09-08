/* ===== ANIMACIONES Y EFECTOS GENERALES ===== */

// ===== INTERSECTION OBSERVER PARA ANIMACIONES =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animaciones específicas por elemento
                handleSpecificAnimations(entry.target);
                
                // Una vez animado, dejar de observar
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Elementos a observar
    const elementsToAnimate = document.querySelectorAll(`
        .servicios,
        .about-section,
        .portfolio-section,
        .faq-section,
        .trabajo-section,
        .card,
        .portfolio-card,
        .faq-item
    `);

    elementsToAnimate.forEach(el => {
        el.classList.add('animate-ready');
        observer.observe(el);
    });
}

// ===== ANIMACIONES ESPECÍFICAS =====
function handleSpecificAnimations(element) {
    // Animación escalonada para tarjetas
    if (element.classList.contains('servicios')) {
        const cards = element.querySelectorAll('.card');
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) scale(1)';
            }, index * 200);
        });
    }
    
    // Animación para portfolio
    if (element.classList.contains('portfolio-section')) {
        const portfolioCards = element.querySelectorAll('.portfolio-card');
        portfolioCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0) rotateY(0)';
            }, index * 150);
        });
    }
    
    // Animación para FAQ
    if (element.classList.contains('faq-section')) {
        const faqItems = element.querySelectorAll('.faq-item');
        faqItems.forEach((item, index) => {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0) scale(1)';
            }, index * 100);
        });
    }
}

// ===== EFECTOS DE HOVER AVANZADOS =====
function initAdvancedHoverEffects() {
    // Efecto 3D para tarjetas de servicios
    const serviceCards = document.querySelectorAll('.card');
    serviceCards.forEach(card => {
        card.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            this.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                translateZ(20px)
            `;
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });
    
    // Efecto de seguimiento del cursor para botones
    const buttons = document.querySelectorAll('.btn, .cta-button, .contacto-btn');
    buttons.forEach(button => {
        button.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            this.style.setProperty('--mouse-x', x + 'px');
            this.style.setProperty('--mouse-y', y + 'px');
        });
    });
}

// ===== EFECTO DE PARTÍCULAS FLOTANTES =====
function createFloatingParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'floating-particles';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: 1;
        overflow: hidden;
    `;
    
    document.body.appendChild(particlesContainer);
    
    // Crear partículas
    for (let i = 0; i < 200; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    const size = Math.random() * 4 + 2;
    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;
    const duration = Math.random() * 20 + 10;
    
    particle.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        background: radial-gradient(circle, rgba(145, 200, 122, 0.3) 0%, transparent 70%);
        border-radius: 50%;
        left: ${x}px;
        top: ${y}px;
        animation: floatParticle ${duration}s infinite linear;
    `;
    
    container.appendChild(particle);
    
    // Remover partícula después de la animación
    setTimeout(() => {
        if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
        }
    }, duration * 1000);
}

// ===== CSS PARA PARTÍCULAS =====
function addParticleStyles() {
    const styles = document.createElement('style');
    styles.textContent = `
        @keyframes floatParticle {
            0% {
                transform: translateY(100vh) rotate(0deg);
                opacity: 0;
            }
            10% {
                opacity: 1;
            }
            90% {
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) rotate(360deg);
                opacity: 0;
            }
        }
        
        .animate-ready {
            opacity: 0;
            transform: translateY(50px);
            transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
        }
        
        .animate-ready.animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .card.animate-ready {
            transform: translateY(50px) scale(0.9);
        }
        
        .portfolio-card.animate-ready {
            transform: translateY(50px) rotateY(-15deg);
        }
        
        .faq-item.animate-ready {
            transform: translateX(-50px) scale(0.95);
        }
    `;
    document.head.appendChild(styles);
}

// ===== EFECTO DE TYPING PARA TEXTOS =====
function initTypingEffects() {
    const typingElements = document.querySelectorAll('[data-typing]');
    
    typingElements.forEach(element => {
        const text = element.textContent;
        const speed = parseInt(element.dataset.typing) || 100;
        
        element.textContent = '';
        element.style.borderRight = '2px solid currentColor';
        
        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, speed);
            } else {
                setTimeout(() => {
                    element.style.borderRight = 'none';
                }, 1000);
            }
        };
        
        // Iniciar cuando el elemento esté visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(typeWriter, 500);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(element);
    });
}

// ===== EFECTO PARALLAX MEJORADO =====
function initEnhancedParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        
        parallaxElements.forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    });
}

// ===== CONTADOR ANIMADO =====
function initAnimatedCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    
    const animateCounter = (counter) => {
        const target = parseInt(counter.dataset.counter);
        const duration = parseInt(counter.dataset.duration) || 2000;
        const increment = target / (duration / 16);
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                counter.textContent = target;
            }
        };
        
        updateCounter();
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    });
    
    counters.forEach(counter => observer.observe(counter));
}

// ===== EFECTOS DE MOUSE TRAIL =====
function initMouseTrail() {
    const trail = [];
    const trailLength = 20;
    
    // Crear elementos del trail
    for (let i = 0; i < trailLength; i++) {
        const dot = document.createElement('div');
        dot.className = 'mouse-trail-dot';
        dot.style.cssText = `
            position: fixed;
            width: 4px;
            height: 4px;
            background: rgba(145, 200, 122, ${1 - i / trailLength});
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            transition: all 0.1s ease;
        `;
        document.body.appendChild(dot);
        trail.push(dot);
    }
    
    let mouseX = 0, mouseY = 0;
    
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    const animateTrail = () => {
        let x = mouseX, y = mouseY;
        
        trail.forEach((dot, index) => {
            const nextDot = trail[index + 1] || trail[0];
            
            dot.style.left = x + 'px';
            dot.style.top = y + 'px';
            
            x += (parseFloat(nextDot.style.left) - x) * 0.3;
            y += (parseFloat(nextDot.style.top) - y) * 0.3;
        });
        
        requestAnimationFrame(animateTrail);
    };
    
    animateTrail();
}

// ===== EFECTOS DE CARGA =====
function initLoadingEffects() {
    // Mostrar elementos gradualmente
    const elements = document.querySelectorAll('section, .card, .portfolio-card');
    
    elements.forEach((element, index) => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        setTimeout(() => {
            element.style.transition = 'all 0.6s ease';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// ===== SMOOTH SCROLLING MEJORADO =====
function initSmoothScrolling() {
    // Polyfill para navegadores que no soportan scroll-behavior
    if (!('scrollBehavior' in document.documentElement.style)) {
        const links = document.querySelectorAll('a[href^="#"]');
        
        links.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                const targetId = this.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = targetSection.offsetTop - headerHeight;
                    
                    smoothScrollTo(targetPosition, 800);
                }
            });
        });
    }
}

function smoothScrollTo(target, duration) {
    const start = window.pageYOffset;
    const distance = target - start;
    let startTime = null;
    
    function animation(currentTime) {
        if (startTime === null) startTime = currentTime;
        const timeElapsed = currentTime - startTime;
        const run = easeInOutQuad(timeElapsed, start, distance, duration);
        window.scrollTo(0, run);
        
        if (timeElapsed < duration) {
            requestAnimationFrame(animation);
        }
    }
    
    function easeInOutQuad(t, b, c, d) {
        t /= d / 2;
        if (t < 1) return c / 2 * t * t + b;
        t--;
        return -c / 2 * (t * (t - 2) - 1) + b;
    }
    
    requestAnimationFrame(animation);
}

// ===== DETECCIÓN DE PERFORMANCE =====
function checkPerformance() {
    const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
    const isLowEnd = navigator.hardwareConcurrency <= 2;
    const isSlowConnection = connection && (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g');
    
    if (isLowEnd || isSlowConnection) {
        // Desactivar animaciones pesadas
        document.body.classList.add('reduced-motion');
        return false;
    }
    
    return true;
}

// ===== INICIALIZACIÓN PRINCIPAL =====
document.addEventListener('DOMContentLoaded', function() {
    // Verificar performance del dispositivo
    const highPerformance = checkPerformance();
    
    // Inicializar animaciones básicas
    addParticleStyles();
    initScrollAnimations();
    initSmoothScrolling();
    initTypingEffects();
    initAnimatedCounters();
    
    // Animaciones avanzadas solo en dispositivos potentes
    if (highPerformance) {
        initAdvancedHoverEffects();
        initEnhancedParallax();
        
        // Partículas y mouse trail solo en desktop
        if (window.innerWidth > 1024) {
            createFloatingParticles();
            // initMouseTrail(); // Descomenta si quieres el efecto de mouse trail
        }
    }
    
    // Efectos de carga
    setTimeout(initLoadingEffects, 100);
    
    console.log('✅ Sistema de animaciones inicializado correctamente');
});

// ===== CLEANUP Y OPTIMIZACIÓN =====
window.addEventListener('beforeunload', function() {
    // Limpiar elementos creados dinámicamente
    const particles = document.querySelector('.floating-particles');
    if (particles) particles.remove();
    
    const trailDots = document.querySelectorAll('.mouse-trail-dot');
    trailDots.forEach(dot => dot.remove());
});

// ===== RESPONSIVE ANIMATIONS =====
function adjustAnimationsForMobile() {
    if (window.innerWidth <= 768) {
        // Reducir animaciones en móvil
        document.body.classList.add('mobile-optimized');
        
        // Desactivar efectos pesados
        const particles = document.querySelector('.floating-particles');
        if (particles) particles.style.display = 'none';
        
        const trailDots = document.querySelectorAll('.mouse-trail-dot');
        trailDots.forEach(dot => dot.style.display = 'none');
    } else {
        document.body.classList.remove('mobile-optimized');
        
        const particles = document.querySelector('.floating-particles');
        if (particles) particles.style.display = 'block';
        
        const trailDots = document.querySelectorAll('.mouse-trail-dot');
        trailDots.forEach(dot => dot.style.display = 'block');
    }
}

window.addEventListener('resize', adjustAnimationsForMobile);
window.addEventListener('orientationchange', adjustAnimationsForMobile);