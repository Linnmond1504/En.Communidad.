/* ===== GESTIÓN DE MODALES ===== */

// ===== ABRIR MODAL =====
function abrirModal(tipo) {
    const modal = document.getElementById('modal-' + tipo);
    if (!modal) return;
    
    // Mostrar modal con animación
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevenir scroll del body
    
    // Agregar clase para animación
    setTimeout(() => {
        modal.classList.add('modal-active');
    }, 10);
    
    // Efecto de sonido opcional (puedes descommentar si tienes sonidos)
    // playSound('modal-open');
    
    // Analytics opcional
    trackEvent('Modal Opened', tipo);
}

// ===== CERRAR MODAL =====
function cerrarModal(tipo) {
    const modal = document.getElementById('modal-' + tipo);
    if (!modal) return;
    
    // Animación de cierre
    modal.classList.remove('modal-active');
    modal.classList.add('modal-closing');
    
    setTimeout(() => {
        modal.style.display = 'none';
        modal.classList.remove('modal-closing');
        document.body.style.overflow = 'auto'; // Restaurar scroll del body
    }, 300);
    
    // Analytics opcional
    trackEvent('Modal Closed', tipo);
}

// ===== CERRAR MODAL AL HACER CLICK FUERA =====
function initModalClickOutside() {
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('.modal');
        
        modals.forEach(modal => {
            if (event.target === modal && modal.style.display === 'block') {
                const modalType = modal.id.replace('modal-', '');
                cerrarModal(modalType);
            }
        });
    });
}

// ===== CERRAR MODAL CON TECLA ESCAPE =====
function initModalEscapeKey() {
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const activeModals = document.querySelectorAll('.modal[style*="block"]');
            
            activeModals.forEach(modal => {
                const modalType = modal.id.replace('modal-', '');
                cerrarModal(modalType);
            });
        }
    });
}

// ===== PREVENIR SCROLL EN BACKGROUND =====
function preventBackgroundScroll() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('wheel', function(e) {
            e.preventDefault();
        }, { passive: false });
        
        modal.addEventListener('touchmove', function(e) {
            e.preventDefault();
        }, { passive: false });
    });
}

// ===== ANIMACIONES DE ENTRADA Y SALIDA =====
function addModalAnimations() {
    const style = document.createElement('style');
    style.textContent = `
        .modal {
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .modal.modal-active {
            opacity: 1;
        }
        
        .modal.modal-closing {
            opacity: 0;
        }
        
        .modal-content {
            transform: scale(0.7) translateY(-50px);
            transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        
        .modal.modal-active .modal-content {
            transform: scale(1) translateY(0);
        }
        
        .modal.modal-closing .modal-content {
            transform: scale(0.8) translateY(20px);
        }
    `;
    document.head.appendChild(style);
}

// ===== FUNCIÓN PARA COTIZAR VIA WHATSAPP =====
function cotizarWhatsApp(servicio) {
    let mensaje = '';
    let telefono = '5491144164921'; // Número de WhatsApp
    
    // Mensajes personalizados según el servicio
    const mensajes = {
        'asesoria': 'Hola! Me interesa el servicio de asesoria. Me gustaría recibir más información sobre el plan básico de $300,000/mes. ¡Gracias!',
        'redes': 'Hola! Me interesa el servicio de Contenido para Redes Sociales. Me gustaría recibir más información sobre el plan básico de $300,000/mes. ¡Gracias!',
        'ads': 'Hola! Me interesa el servicio de Gestión Publicitaria (Meta Ads). Me gustaría recibir más información sobre el plan básico de $150,000/mes. ¡Gracias!'
    };
    
    mensaje = mensajes[servicio] || 'Hola! Me interesa conocer más sobre sus servicios de marketing digital. ¡Gracias!';
    
    // Construir URL de WhatsApp
    const url = `https://wa.me/${telefono}?text=${encodeURIComponent(mensaje)}`;
    
    // Abrir WhatsApp
    window.open(url, '_blank');
    
    // Efecto visual en el botón
    const button = event.target;
    button.style.transform = 'scale(0.95)';
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
    
    // Cerrar modal después de un delay
    setTimeout(() => {
        const modalType = button.closest('.modal').id.replace('modal-', '');
        cerrarModal(modalType);
    }, 1000);
    
    // Analytics
    trackEvent('WhatsApp Contact', servicio);
}

// ===== FUNCIÓN DE TRACKING (OPCIONAL) =====
function trackEvent(action, label) {
    // Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            'custom_parameter': label
        });
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', action, { service: label });
    }
    
    // Console log para desarrollo
    console.log(`📊 Event tracked: ${action} - ${label}`);
}

// ===== ACCESIBILIDAD - FOCUS TRAP =====
function initFocusTrap() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                const focusableElements = modal.querySelectorAll(
                    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
                );
                
                const firstElement = focusableElements[0];
                const lastElement = focusableElements[focusableElements.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstElement) {
                        lastElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastElement) {
                        firstElement.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    });
}

// ===== LAZY LOADING PARA IMÁGENES EN MODALES =====
function initModalImageLazyLoading() {
    const modalImages = document.querySelectorAll('.modal img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    modalImages.forEach(img => imageObserver.observe(img));
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades de modales
    initModalClickOutside();
    initModalEscapeKey();
    preventBackgroundScroll();
    addModalAnimations();
    initFocusTrap();
    initModalImageLazyLoading();
    
    console.log('✅ Sistema de modales inicializado correctamente');
});

// ===== UTILIDADES ADICIONALES =====

// Verificar si un modal está abierto
function isModalOpen() {
    const activeModals = document.querySelectorAll('.modal[style*="block"]');
    return activeModals.length > 0;
}

// Cerrar todos los modales
function closeAllModals() {
    const activeModals = document.querySelectorAll('.modal[style*="block"]');
    activeModals.forEach(modal => {
        const modalType = modal.id.replace('modal-', '');
        cerrarModal(modalType);
    });
}

// Redimensionar modal según contenido
function resizeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (!modal) return;
    
    const modalContent = modal.querySelector('.modal-content');
    const windowHeight = window.innerHeight;
    const contentHeight = modalContent.scrollHeight;
    
    if (contentHeight > windowHeight * 0.9) {
        modalContent.style.maxHeight = windowHeight * 0.9 + 'px';
        modalContent.style.overflowY = 'auto';
    }
}