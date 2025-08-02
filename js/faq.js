/* ===== PREGUNTAS FRECUENTES - FAQ ===== */

// ===== TOGGLE FAQ =====
function toggleFAQ(element) {
    const faqItem = element.parentElement;
    const answer = faqItem.querySelector('.faq-answer');
    const isActive = faqItem.classList.contains('active');

    // Cerrar todas las FAQs primero
    closeAllFAQs();

    // Si no estaba activa, abrirla
    if (!isActive) {
        openFAQ(faqItem, answer);
    }

    // Efecto de vibración en el icono
    addIconEffect(element.querySelector('.faq-icon'));
}

// ===== ABRIR FAQ =====
function openFAQ(faqItem, answer) {
    faqItem.classList.add('active');
    answer.classList.add('active');
    
    // Calcular altura para animación suave
    answer.style.maxHeight = answer.scrollHeight + 'px';
    
    // Scroll suave hacia la pregunta si está fuera de vista
    setTimeout(() => {
        scrollToFAQ(faqItem);
    }, 300);
    
    // Analytics
    trackFAQInteraction('opened', faqItem.querySelector('h3').textContent);
}

// ===== CERRAR TODAS LAS FAQS =====
function closeAllFAQs() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const answer = item.querySelector('.faq-answer');
        item.classList.remove('active');
        answer.classList.remove('active');
        answer.style.maxHeight = '0';
    });
}

// ===== EFECTO EN EL ICONO =====
function addIconEffect(icon) {
    if (!icon) return;
    
    icon.style.animation = 'none';
    icon.style.transform = 'scale(1.2)';
    
    setTimeout(() => {
        icon.style.transform = '';
        icon.style.animation = '';
    }, 200);
}

// ===== SCROLL HACIA FAQ ACTIVA =====
function scrollToFAQ(faqItem) {
    const rect = faqItem.getBoundingClientRect();
    const headerHeight = document.querySelector('.header').offsetHeight;
    
    if (rect.top < headerHeight || rect.bottom > window.innerHeight) {
        const offsetTop = faqItem.offsetTop - headerHeight - 20;
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
}

// ===== ANIMACIÓN DE ENTRADA ESCALONADA =====
function initFAQAnimations() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    // Configurar estado inicial
    faqItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
    });
    
    // Observer para animar cuando entren en vista
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const faqItems = entry.target.querySelectorAll('.faq-item');
                
                faqItems.forEach((item, index) => {
                    setTimeout(() => {
                        item.style.opacity = '1';
                        item.style.transform = 'translateY(0)';
                        item.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
                    }, index * 100);
                });
                
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    const faqSection = document.querySelector('.faq-section');
    if (faqSection) {
        observer.observe(faqSection);
    }
}

// ===== BÚSQUEDA EN FAQ =====
function initFAQSearch() {
    // Crear campo de búsqueda
    const searchInput = createSearchInput();
    const faqContainer = document.querySelector('.faq-container');
    
    if (faqContainer && searchInput) {
        faqContainer.insertBefore(searchInput, faqContainer.firstChild);
        
        // Evento de búsqueda
        searchInput.addEventListener('input', function(e) {
            filterFAQs(e.target.value);
        });
    }
}

// ===== CREAR INPUT DE BÚSQUEDA =====
function createSearchInput() {
    const searchContainer = document.createElement('div');
    searchContainer.className = 'faq-search-container';
    searchContainer.style.cssText = `
        margin-bottom: 2rem;
        position: relative;
        max-width: 500px;
        margin-left: auto;
        margin-right: auto;
    `;
    
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.placeholder = '🔍 Buscar pregunta...';
    searchInput.className = 'faq-search-input';
    searchInput.style.cssText = `
        width: 100%;
        padding: 15px 20px;
        border: 2px solid #e0e0e0;
        border-radius: 25px;
        font-size: 1rem;
        outline: none;
        transition: all 0.3s ease;
        background: white;
        box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    `;
    
    // Efectos de focus
    searchInput.addEventListener('focus', function() {
        this.style.borderColor = '#667eea';
        this.style.boxShadow = '0 6px 20px rgba(102, 126, 234, 0.2)';
    });
    
    searchInput.addEventListener('blur', function() {
        this.style.borderColor = '#e0e0e0';
        this.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
    });
    
    searchContainer.appendChild(searchInput);
    return searchContainer;
}

// ===== FILTRAR FAQs =====
function filterFAQs(searchTerm) {
    const faqItems = document.querySelectorAll('.faq-item');
    const term = searchTerm.toLowerCase().trim();
    let visibleCount = 0;
    
    faqItems.forEach(item => {
        const question = item.querySelector('h3').textContent.toLowerCase();
        const answer = item.querySelector('.faq-answer p').textContent.toLowerCase();
        
        if (question.includes(term) || answer.includes(term) || term === '') {
            item.style.display = 'block';
            item.style.opacity = '1';
            item.style.transform = 'translateY(0)';
            visibleCount++;
        } else {
            item.style.display = 'none';
        }
    });
    
    // Mostrar mensaje si no hay resultados
    showNoResultsMessage(visibleCount === 0 && term !== '');
}

// ===== MENSAJE SIN RESULTADOS =====
function showNoResultsMessage(show) {
    let noResultsMsg = document.querySelector('.faq-no-results');
    
    if (show && !noResultsMsg) {
        noResultsMsg = document.createElement('div');
        noResultsMsg.className = 'faq-no-results';
        noResultsMsg.innerHTML = `
            <div style="text-align: center; padding: 3rem; color: #666;">
                <div style="font-size: 3rem; margin-bottom: 1rem;">🤔</div>
                <h3 style="margin-bottom: 1rem;">No encontramos esa pregunta</h3>
                <p>¿No encontraste lo que buscabas? ¡Contáctanos directamente!</p>
                <button onclick="abrirWhatsApp()" class="whatsapp-button" style="margin-top: 1rem;">
                    📱 Preguntar por WhatsApp
                </button>
            </div>
        `;
        
        const faqContainer = document.querySelector('.faq-container');
        faqContainer.appendChild(noResultsMsg);
    } else if (!show && noResultsMsg) {
        noResultsMsg.remove();
    }
}

// ===== TECLADO SHORTCUTS =====
function initFAQKeyboardShortcuts() {
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + F para enfocar búsqueda
        if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
            const searchInput = document.querySelector('.faq-search-input');
            if (searchInput) {
                e.preventDefault();
                searchInput.focus();
            }
        }
        
        // Escape para limpiar búsqueda
        if (e.key === 'Escape') {
            const searchInput = document.querySelector('.faq-search-input');
            if (searchInput && document.activeElement === searchInput) {
                searchInput.value = '';
                filterFAQs('');
                searchInput.blur();
            }
        }
    });
}

// ===== ANALYTICS PARA FAQ =====
function trackFAQInteraction(action, question) {
    // Google Analytics
    if (typeof gtag !== 'undefined') {
        gtag('event', 'faq_interaction', {
            'action': action,
            'question': question.substring(0, 100) // Limitar longitud
        });
    }
    
    // Console para desarrollo
    console.log(`📊 FAQ ${action}: ${question}`);
}

// ===== EXPANDIR/CONTRAER TODAS =====
function createExpandCollapseButtons() {
    const buttonsContainer = document.createElement('div');
    buttonsContainer.className = 'faq-controls';
    buttonsContainer.style.cssText = `
        text-align: center;
        margin-bottom: 2rem;
        gap: 1rem;
        display: flex;
        justify-content: center;
        flex-wrap: wrap;
    `;
    
    const expandAllBtn = document.createElement('button');
    expandAllBtn.textContent = '📖 Expandir Todo';
    expandAllBtn.className = 'faq-control-btn';
    expandAllBtn.onclick = expandAllFAQs;
    
    const collapseAllBtn = document.createElement('button');
    collapseAllBtn.textContent = '📋 Contraer Todo';
    collapseAllBtn.className = 'faq-control-btn';
    collapseAllBtn.onclick = closeAllFAQs;
    
    // Estilos para botones
    [expandAllBtn, collapseAllBtn].forEach(btn => {
        btn.style.cssText = `
            padding: 8px 16px;
            border: 2px solid #667eea;
            background: transparent;
            color: #667eea;
            border-radius: 20px;
            cursor: pointer;
            font-size: 0.9rem;
            transition: all 0.3s ease;
            margin: 0 0.5rem;
        `;
        
        btn.addEventListener('mouseenter', function() {
            this.style.background = '#667eea';
            this.style.color = 'white';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.background = 'transparent';
            this.style.color = '#667eea';
        });
    });
    
    buttonsContainer.appendChild(expandAllBtn);
    buttonsContainer.appendChild(collapseAllBtn);
    
    return buttonsContainer;
}

// ===== EXPANDIR TODAS LAS FAQs =====
function expandAllFAQs() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach((item, index) => {
        setTimeout(() => {
            const answer = item.querySelector('.faq-answer');
            item.classList.add('active');
            answer.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
        }, index * 100);
    });
}

// ===== COMPARTIR FAQ =====
function addShareButtons() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const shareBtn = document.createElement('button');
        shareBtn.innerHTML = '🔗';
        shareBtn.className = 'faq-share-btn';
        shareBtn.style.cssText = `
            position: absolute;
            top: 1rem;
            right: 4rem;
            background: rgba(255, 255, 255, 0.2);
            border: none;
            border-radius: 50%;
            width: 30px;
            height: 30px;
            cursor: pointer;
            font-size: 0.9rem;
            opacity: 0;
            transition: all 0.3s ease;
        `;
        
        shareBtn.onclick = function(e) {
            e.stopPropagation();
            shareFAQ(item);
        };
        
        const question = item.querySelector('.faq-question');
        question.style.position = 'relative';
        question.appendChild(shareBtn);
        
        // Mostrar botón al hover
        item.addEventListener('mouseenter', function() {
            shareBtn.style.opacity = '1';
        });
        
        item.addEventListener('mouseleave', function() {
            shareBtn.style.opacity = '0';
        });
    });
}

// ===== COMPARTIR FAQ ESPECÍFICA =====
function shareFAQ(faqItem) {
    const question = faqItem.querySelector('h3').textContent;
    const url = window.location.href;
    
    if (navigator.share) {
        navigator.share({
            title: question,
            url: url
        });
    } else {
        // Fallback: copiar al clipboard
        navigator.clipboard.writeText(`${question} - ${url}`).then(() => {
            showNotification('Enlace copiado al portapapeles');
        });
    }
}

// ===== NOTIFICACIÓN TEMPORAL =====
function showNotification(message) {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 2rem;
        right: 2rem;
        background: #4CAF50;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        z-index: 10000;
        animation: slideInRight 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// ===== INICIALIZACIÓN =====
document.addEventListener('DOMContentLoaded', function() {
    // Inicializar funcionalidades FAQ
    initFAQAnimations();
    initFAQKeyboardShortcuts();
    
    // Funcionalidades opcionales (descomenta si las quieres)
    // initFAQSearch();
    // addShareButtons();
    
    // Agregar controles de expandir/contraer
    const faqContainer = document.querySelector('.faq-container');
    if (faqContainer) {
        const controls = createExpandCollapseButtons();
        faqContainer.insertBefore(controls, faqContainer.firstChild);
    }
    
    console.log('✅ Sistema FAQ inicializado correctamente');
});

// ===== RESPONSIVE HELPERS =====
function adjustFAQForMobile() {
    if (window.innerWidth <= 768) {
        const faqItems = document.querySelectorAll('.faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            question.style.padding = '1rem';
        });
    }
}

// Ajustar en redimensión
window.addEventListener('resize', adjustFAQForMobile);