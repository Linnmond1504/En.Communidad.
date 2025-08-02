/* ===== INTEGRACIÓN WHATSAPP ===== */

// Configuración de WhatsApp
const WHATSAPP_CONFIG = {
    numero: '5491144164921', // Número de WhatsApp (incluye código de país)
    mensajes: {
        general: '¡Hola! Me interesa conocer más sobre sus servicios de marketing digital. ¿Podrían brindarme más información?',
        servicios: '¡Hola! Vi su página web y me interesa contratar sus servicios. ¿Podemos conversar?',
        faq: '¡Hola! Tengo algunas preguntas sobre sus servicios que no encontré en la sección de preguntas frecuentes.',
        about: '¡Hola! Me gustaría conocer más sobre su empresa y cómo trabajan.',
        portfolio: '¡Hola! Vi algunos de sus trabajos y me gustaría saber si pueden ayudarme con un proyecto similar.'
    }
};

// ===== FUNCIÓN PRINCIPAL ABRIR WHATSAPP =====
function abrirWhatsApp(tipoMensaje = 'general', mensajeCustom = '') {
    let mensaje;
    
    // Determinar mensaje según contexto
    if (mensajeCustom) {
        mensaje = mensajeCustom;
    } else {
        mensaje = WHATSAPP_CONFIG.mensajes[tipoMensaje] || WHATSAPP_CONFIG.mensajes.general;
    }
    
    // Agregar información de contexto
    mensaje = agregarContexto(mensaje, tipoMensaje);
    
    // Construir URL de WhatsApp
    const url = construirURLWhatsApp(mensaje);
    
    // Abrir WhatsApp
    abrirVentanaWhatsApp(url);
    
    // Efectos visuales y analytics
    aplicarEfectoVisual();
    trackWhatsAppClick(tipoMensaje);
}

// ===== CONSTRUIR URL DE WHATSAPP =====
function construirURLWhatsApp(mensaje) {
    const numeroLimpio = WHATSAPP_CONFIG.numero.replace(/\D/g, '');
    const mensajeCodificado = encodeURIComponent(mensaje);
    
    // Detectar si es móvil para usar la app nativa
    const esMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    
    if (esMobile) {
        return `whatsapp://send?phone=${numeroLimpio}&text=${mensajeCodificado}`;
    } else {
        return `https://wa.me/${numeroLimpio}?text=${mensajeCodificado}`;
    }
}

// ===== AGREGAR CONTEXTO AL MENSAJE =====
function agregarContexto(mensaje, tipo) {
    const hora = new Date().toLocaleTimeString('es-AR', { 
        hour: '2-digit', 
        minute: '2-digit' 
    });
    
    const fecha = new Date().toLocaleDateString('es-AR');
    const pagina = window.location.pathname;
    
    let contexto = `\n\n---\nEnviado desde: ${window.location.hostname}\nFecha: ${fecha}\nHora: ${hora}`;
    
    // Agregar contexto específico según el tipo
    switch(tipo) {
        case 'servicios':
            contexto += '\nSección: Servicios';
            break;
        case 'about':
            contexto += '\nSección: Sobre Nosotros';
            break;
        case 'portfolio':
            contexto += '\nSección: Portfolio';
            break;
        case 'faq':
            contexto += '\nSección: Preguntas Frecuentes';
            break;
    }
    
    return mensaje;
}

// ===== ABRIR VENTANA WHATSAPP =====
function abrirVentanaWhatsApp(url) {
    // Intentar abrir en app nativa primero
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    
    // Simular click
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    // Fallback para desktop si no se abre la app
    setTimeout(() => {
        if (!document.hidden) {
            const webUrl = url.replace('whatsapp://send', 'https://web.whatsapp.com/send');
            window.open(webUrl, '_blank', 'noopener,noreferrer');
        }
    }, 1000);
}

// ===== EFECTOS VISUALES =====
function aplicarEfectoVisual() {
    const button = event?.target;
    if (!button) return;
    
    // Efecto de click
    button.style.transform = 'scale(0.95)';
    button.style.transition = 'transform 0.15s ease';
    
    setTimeout(() => {
        button.style.transform = '';
    }, 150);
    
    // Efecto de ondas (ripple)
    crearEfectoOnda(button);
}

// ===== CREAR EFECTO DE ONDA =====
function crearEfectoOnda(button) {
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = rect.left + rect.width / 2 - size / 2;
    const y = rect.top + rect.height / 2 - size / 2;
    
    const ripple = document.createElement('div');
    ripple.style.cssText = `
        position: fixed;
        border-radius: 50%;
        background: rgba(37, 211, 102, 0.3);
        transform: scale(0);
        animation: ripple 0.6s linear;
        left: ${x}px;
        top: ${y}px;
        width: ${size}px;
        height: ${size}px;
        pointer-events: none;
        z-index: 9999;
    `;
    
    document.body.appendChild(ripple);
    
    ripple.addEventListener('animationend', () => {
        ripple.remove();
    });
}

// ===== CSS PARA ANIMACIÓN DE ONDA =====
function agregarEstilosOnda() {
    if (document.getElementById('ripple-styles')) return;
    
    const styles = document.createElement('style');
    styles.id = 'ripple-styles';
    styles.textContent = `
        @keyframes ripple {
            to {
                transform: scale(2);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(styles);
}

// ===== BOTÓN FLOTANTE DE WHATSAPP =====
function crearBotonFlotante() {
    const botonFlotante = document.createElement('div');
    botonFlotante.id = 'whatsapp-float';
    botonFlotante.innerHTML = `
        <div class="whatsapp-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.190z"/>
            </svg>
        </div>
        
    `;
    
    botonFlotante.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(135deg, rgba(37, 211, 102, 1) 0%, rgba(18, 140, 126, 1) 100%) !important;
        color: white;
        border-radius: 50px;
        padding: 15px 20px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(37, 211, 102, 0.3);
        z-index: 1000;
        display: flex;
        align-items: center;
        gap: 10px;
        transition: all 0.3s ease;
        transform: translateX(200px);
        opacity: 0;
        font-family: inherit;
        font-weight: 500;
        max-width: 200px;
    `;
    
    botonFlotante.onclick = () => abrirWhatsApp('general');
    
    document.body.appendChild(botonFlotante);
    
    // Mostrar después de un delay
    setTimeout(() => {
        botonFlotante.style.transform = 'translateX(0)';
        botonFlotante.style.opacity = '1';
    }, 2000);
    
    // Efectos hover
    botonFlotante.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px) scale(1.05)';
        this.style.boxShadow = '0 8px 30px rgba(37, 211, 102, 0.4)';
    });
    
    botonFlotante.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 20px rgba(37, 211, 102, 0.3)';
    });
    
    return botonFlotante;
}

// ===== FUNCIONES ESPECÍFICAS POR SECCIÓN =====
function iniciarConversacion() {
    abrirWhatsApp('about', '¡Hola! Vi la información sobre su empresa en la sección "Quiénes Somos" y me gustaría conversar sobre cómo pueden ayudarme con mi proyecto.');
}

// ===== ANALYTICS =====
function trackWhatsAppClick(tipo) {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'whatsapp_click', {
            'tipo_mensaje': tipo,
            'timestamp': new Date().toISOString()
        });
    }
    
    // Facebook Pixel
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Contact', {
            content_name: 'WhatsApp Click',
            content_category: tipo
        });
    }
    
    console.log(`📱 WhatsApp click tracked: ${tipo}`);
}

// ===== DETECCIÓN DE HORARIO =====
function estaEnHorarioAtencion() {
    const ahora = new Date();
    const hora = ahora.getHours();
    const dia = ahora.getDay(); // 0 = Domingo, 6 = Sábado
    
    // Horario de atención: Lunes a Viernes 9-18, Sábados 9-13
    if (dia >= 1 && dia <= 5) { // Lunes a Viernes
        return hora >= 9 && hora < 18;
    } else if (dia === 6) { // Sábado
        return hora >= 9 && hora < 13;
    }
    
    return false; // Domingo o fuera de horario
}

// ===== MENSAJE DE ESTADO =====
function mostrarEstadoAtencion() {
    const enHorario = estaEnHorarioAtencion();
    const botonFlotante = document.getElementById('whatsapp-float');
    
    if (botonFlotante) {
        const textoSpan = botonFlotante.querySelector('.whatsapp-text');
        if (enHorario) {
            textoSpan.textContent = '💬 ¡Estamos online!';
            botonFlotante.style.background = 'linear-gradient(135deg, #25d366 0%, #128c7e 100%)';
        } else {
            botonFlotante.style.background = 'linear-gradient(135deg, #666 0%, #444 100%)';
        }
    }
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Agregar estilos necesarios
    agregarEstilosOnda();
    
    // Crear botón flotante
    crearBotonFlotante();
    
    // Actualizar estado cada minuto
    mostrarEstadoAtencion();
    setInterval(mostrarEstadoAtencion, 60000);
    
    console.log('✅ Sistema WhatsApp inicializado correctamente');
});

// ===== RESPONSIVE =====
function ajustarWhatsAppMobile() {
    const botonFlotante = document.getElementById('whatsapp-float');
    if (!botonFlotante) return;
    
    if (window.innerWidth <= 768) {
        botonFlotante.style.bottom = '80px'; // Evitar conflicto con scroll-to-top
        botonFlotante.style.right = '15px';
        botonFlotante.style.padding = '12px 15px';
        
        const texto = botonFlotante.querySelector('.whatsapp-text');
        if (window.innerWidth <= 480) {
            texto.style.display = 'none';
            botonFlotante.style.borderRadius = '50%';
            botonFlotante.style.width = '50px';
            botonFlotante.style.height = '50px';
            botonFlotante.style.padding = '12px';
        }
    }
}

window.addEventListener('resize', ajustarWhatsAppMobile);
window.addEventListener('load', ajustarWhatsAppMobile);