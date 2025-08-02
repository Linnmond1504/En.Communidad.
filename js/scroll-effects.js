/* ===== SCROLL EFFECTS - EFECTOS DE DESPLAZAMIENTO ===== */

// Variables globales
let lastScrollTop = 0;
const header = document.getElementById('header');
const scrollToTopBtn = document.getElementById('scrollToTop');

// ===== FUNCIÓN PRINCIPAL DE SCROLL =====
function initScrollEffects() {
    // Evento de scroll optimizado con throttle
    let ticking = false;
    
    function updateOnScroll() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Efecto del header
        handleHeaderScroll(scrollTop);
        
        // Mostrar/ocultar botón scroll to top
        // handleScrollToTopButton(scrollTop);
        
        lastScrollTop = scrollTop;
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    });
}

// ===== MANEJO DEL HEADER AL HACER SCROLL =====
function handleHeaderScroll(scrollTop) {
    if (scrollTop > 100) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
}

// ===== MANEJO DEL BOTÓN SCROLL TO TOP =====
function handleScrollToTopButton(scrollTop) {
    if (scrollTop > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
}

// ===== FUNCIÓN SCROLL TO TOP =====
function scrollToTop() {
    // Animación suave hacia arriba
    const scrollDuration = 10;
    const scrollStep = -window.scrollY / (scrollDuration / 15);
    
    function smoothScroll() {
        if (window.scrollY !== 0) {
            window.scrollBy(0, scrollStep);
            setTimeout(smoothScroll, 15);
        }
    }
    
    smoothScroll();
    
    // Efecto visual en el botón
    scrollToTopBtn.style.transform = 'scale(0.9)';
    setTimeout(() => {
        scrollToTopBtn.style.transform = '';
    }, 150);
}

// ===== SMOOTH SCROLL PARA ENLACES DE NAVEGACIÓN =====
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.navbar a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = header.offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Efecto visual en el enlace
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            }
        });
    });
}

// ===== EFECTO PARALLAX SUAVE PARA ELEMENTOS =====
function initParallaxEffect() {
    const parallaxElements = document.querySelectorAll('.home .circle, .home .circle2, .home .circle3, .home .circle4');
    
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        parallaxElements.forEach((element, index) => {
            const speed = 0.1 + (index * 0.05); // Diferentes velocidades
            element.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });
}

// ===== ANIMACIONES DE ENTRADA AL HACER SCROLL =====
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                
                // Animación escalonada para elementos hijos
                const children = entry.target.querySelectorAll('.card, .portfolio-card, .faq-item');
                children.forEach((child, index) => {
                    setTimeout(() => {
                        child.style.opacity = '1';
                        child.style.transform = 'translateY(0)';
                    }, index * 100);
                });
            }
        });
    }, observerOptions);
    
    // Observar secciones
    const sections = document.querySelectorAll('.servicios, .portfolio-section, .faq-section');
    sections.forEach(section => {
        observer.observe(section);
    });
}

// ===== EFECTO DE TYPING PARA EL TÍTULO PRINCIPAL =====
function initTypingEffect() {
    const titleElement = document.querySelector('.home-content h1');
    if (!titleElement) return;
    
    const originalText = titleElement.textContent;
    titleElement.textContent = '';
    titleElement.style.borderRight = '2px solid #333';
    
    let i = 0;
    function typeWriter() {
        if (i < originalText.length) {
            titleElement.textContent += originalText.charAt(i);
            i++;
            setTimeout(typeWriter, 100);
        } else {
            // Remover cursor después de completar
            setTimeout(() => {
                titleElement.style.borderRight = 'none';
            }, 1000);
        }
    }
    
    // Iniciar después de que la página cargue
    setTimeout(typeWriter, 500);
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar todos los efectos de scroll
    initScrollEffects();
    initSmoothScrolling();
    initScrollAnimations();
    
    // Efectos visuales adicionales
    initParallaxEffect();
    
    // Efecto de typing opcional (descomenta si lo quieres)
     //initTypingEffect();
    
    console.log('✅ Efectos de scroll inicializados correctamente');
});

// ===== FUNCIÓN DE THROTTLE PARA OPTIMIZACIÓN =====
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// ===== DETECCIÓN DE DISPOSITIVO MÓVIL =====
function isMobile() {
    return window.innerWidth <= 768;
}

// ===== OPTIMIZACIÓN PARA MÓVILES =====
if (isMobile()) {
    // Desactivar efectos pesados en móviles
    const heavyAnimations = document.querySelectorAll('.parallax, .complex-animation');
    heavyAnimations.forEach(element => {
        element.style.animation = 'none';
        element.style.transform = 'none';
    });
}