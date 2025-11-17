/**
 * PORTFÓLIO PESSOAL - SCRIPT.JS
 * Desenvolvido por [SEU NOME]
 * 
 * Funcionalidades:
 * - Theme Toggle (Light/Dark Mode com localStorage)
 * - Menu Mobile
 * - Validação de Formulário
 * - Scroll Animations
 * - Smooth Scroll
 */

'use strict';

// ========================================
// THEME TOGGLE (LIGHT/DARK MODE)
// ========================================

const themeToggle = document.querySelector('.theme-toggle');
const html = document.documentElement;

/**
 * Inicializar tema salvo do localStorage
 */
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    html.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

/**
 * Atualizar ícone do tema
 */
function updateThemeIcon(theme) {
    themeToggle.textContent = theme === 'light' ? '🌙' : '☀️';
}

/**
 * Toggle entre light e dark mode
 */
function toggleTheme() {
    const currentTheme = html.getAttribute('data-theme');
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
    
    // Animação no botão
    themeToggle.style.transform = 'rotate(360deg)';
    setTimeout(() => {
        themeToggle.style.transform = '';
    }, 300);
}

// Event listener para o botão de tema
themeToggle.addEventListener('click', toggleTheme);

// Inicializar tema ao carregar a página
initTheme();


// ========================================
// MENU MOBILE
// ========================================

const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
const navLinksItems = document.querySelectorAll('.nav-links a');

/**
 * Toggle do menu mobile
 */
function toggleMenu() {
    const isActive = navLinks.classList.toggle('active');
    menuToggle.textContent = isActive ? '✕' : '☰';
    menuToggle.setAttribute('aria-expanded', isActive);
    
    // Animação nos itens do menu
    if (isActive) {
        animateMenuItems();
    }
}

/**
 * Animar itens do menu quando abrir
 */
function animateMenuItems() {
    navLinksItems.forEach((link, index) => {
        link.style.animation = `fadeInLeft 0.4s ease ${index * 0.1}s forwards`;
    });
}

/**
 * Fechar menu
 */
function closeMenu() {
    navLinks.classList.remove('active');
    menuToggle.textContent = '☰';
    menuToggle.setAttribute('aria-expanded', 'false');
}

// Event listener para toggle do menu
menuToggle.addEventListener('click', toggleMenu);

// Fechar menu ao clicar em um link
navLinksItems.forEach(link => {
    link.addEventListener('click', closeMenu);
});

// Fechar menu ao clicar fora
document.addEventListener('click', (e) => {
    if (!navLinks.contains(e.target) && !menuToggle.contains(e.target)) {
        closeMenu();
    }
});


// ========================================
// SCROLL ANIMATIONS (INTERSECTION OBSERVER)
// ========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

/**
 * Callback do Intersection Observer
 */
function handleIntersection(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            
            // Animações específicas para cards do portfólio
            if (entry.target.id === 'portfolio') {
                animatePortfolioCards();
            }
        }
    });
}

/**
 * Animar cards do portfólio em sequência
 */
function animatePortfolioCards() {
    const cards = document.querySelectorAll('.portfolio-card');
    cards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Criar e configurar o observer
const observer = new IntersectionObserver(handleIntersection, observerOptions);

// Observar todas as seções
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// Preparar cards do portfólio para animação
document.querySelectorAll('.portfolio-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'all 0.5s ease';
});


// ========================================
// VALIDAÇÃO DE FORMULÁRIO
// ========================================

const form = document.getElementById('contactForm');
const formInputs = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: document.getElementById('message')
};

/**
 * Mostrar erro no campo
 */
function showError(input, message) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.form-error');
    
    input.style.borderColor = '#ef4444';
    error.classList.add('show');
    
    if (message) {
        error.textContent = message;
    }
    
    // Animação de shake
    input.style.animation = 'shake 0.3s ease';
    setTimeout(() => {
        input.style.animation = '';
    }, 300);
}

/**
 * Esconder erro no campo
 */
function hideError(input) {
    const formGroup = input.parentElement;
    const error = formGroup.querySelector('.form-error');
    
    input.style.borderColor = '';
    error.classList.remove('show');
}

/**
 * Validar campo nome
 */
function validateName(value) {
    return value.trim().length >= 3;
}

/**
 * Validar campo email
 */
function validateEmail(value) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(value.trim());
}

/**
 * Validar campo assunto
 */
function validateSubject(value) {
    return value.trim().length >= 3;
}

/**
 * Validar campo mensagem
 */
function validateMessage(value) {
    return value.trim().length >= 10;
}

// Validação em tempo real
formInputs.name.addEventListener('input', (e) => {
    if (validateName(e.target.value)) {
        hideError(e.target);
    }
});

formInputs.email.addEventListener('input', (e) => {
    if (validateEmail(e.target.value)) {
        hideError(e.target);
    }
});

formInputs.subject.addEventListener('input', (e) => {
    if (validateSubject(e.target.value)) {
        hideError(e.target);
    }
});

formInputs.message.addEventListener('input', (e) => {
    if (validateMessage(e.target.value)) {
        hideError(e.target);
    }
});

/**
 * Validar formulário completo
 */
function validateForm() {
    let isValid = true;

    // Validar nome
    if (!validateName(formInputs.name.value)) {
        showError(formInputs.name, 'Nome deve ter pelo menos 3 caracteres');
        isValid = false;
    } else {
        hideError(formInputs.name);
    }

    // Validar email
    if (!validateEmail(formInputs.email.value)) {
        showError(formInputs.email, 'Por favor, insira um email válido');
        isValid = false;
    } else {
        hideError(formInputs.email);
    }

    // Validar assunto
    if (!validateSubject(formInputs.subject.value)) {
        showError(formInputs.subject, 'Assunto deve ter pelo menos 3 caracteres');
        isValid = false;
    } else {
        hideError(formInputs.subject);
    }

    // Validar mensagem
    if (!validateMessage(formInputs.message.value)) {
        showError(formInputs.message, 'Mensagem deve ter pelo menos 10 caracteres');
        isValid = false;
    } else {
        hideError(formInputs.message);
    }

    return isValid;
}

/**
 * Mostrar mensagem de sucesso
 */
function showSuccessMessage() {
    const message = document.createElement('div');
    message.className = 'success-message';
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #10b981;
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
        z-index: 9999;
        animation: slideInRight 0.4s ease;
        font-weight: 500;
    `;
    message.innerHTML = '<strong>✓</strong> Mensagem enviada com sucesso!';
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => message.remove(), 400);
    }, 3000);
}

/**
 * Simular envio do formulário
 */
function submitForm(submitButton) {
    const originalText = submitButton.innerHTML;
    
    // Estado: Enviando
    submitButton.innerHTML = '<span>✓ Enviando...</span>';
    submitButton.style.background = '#f59e0b';
    submitButton.disabled = true;
    
    // Simular envio (sem backend)
    setTimeout(() => {
        // Estado: Enviado
        submitButton.innerHTML = '<span>✓ Enviado com sucesso!</span>';
        submitButton.style.background = '#10b981';
        
        // Reset após 2 segundos
        setTimeout(() => {
            form.reset();
            submitButton.innerHTML = originalText;
            submitButton.style.background = '';
            submitButton.disabled = false;
            showSuccessMessage();
        }, 2000);
    }, 1000);
}

/**
 * Scroll para o primeiro erro
 */
function scrollToFirstError() {
    const firstError = form.querySelector('.form-error.show');
    if (firstError) {
        firstError.parentElement.querySelector('input, textarea').scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// Event listener para submit do formulário
form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    if (validateForm()) {
        const submitButton = form.querySelector('button[type="submit"]');
        submitForm(submitButton);
    } else {
        scrollToFirstError();
    }
});


// ========================================
// SMOOTH SCROLL
// ========================================

/**
 * Scroll suave para âncoras
 */
function smoothScroll(target) {
    if (target) {
        const headerOffset = 80;
        const elementPosition = target.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

// Event listener para links com âncora
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        smoothScroll(target);
    });
});


// ========================================
// HEADER SCROLL EFFECT
// ========================================

const header = document.querySelector('header');
let lastScroll = 0;

/**
 * Adicionar efeito no header ao scrollar
 */
function handleHeaderScroll() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        header.style.boxShadow = '0 5px 20px var(--shadow)';
    } else {
        header.style.boxShadow = '0 2px 10px var(--shadow)';
    }
    
    lastScroll = currentScroll;
}

// Event listener para scroll
window.addEventListener('scroll', handleHeaderScroll);


// ========================================
// EFEITO RIPPLE NOS BOTÕES
// ========================================

/**
 * Criar efeito ripple no botão
 */
function createRipple(e, button) {
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    const ripple = document.createElement('span');
    ripple.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 0;
        height: 0;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        transform: translate(-50%, -50%);
        animation: ripple 0.6s ease-out;
        pointer-events: none;
    `;
    
    button.appendChild(ripple);
    
    setTimeout(() => ripple.remove(), 600);
}

// Adicionar efeito ripple em todos os botões CTA
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('mouseenter', (e) => createRipple(e, button));
});


// ========================================
// LAZY LOADING DE IMAGENS
// ========================================

/**
 * Implementar lazy loading para imagens
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                imageObserver.unobserve(img);
            }
        });
    });
    
    // Observar imagens com data-src
    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}


// ========================================
// ADICIONAR ANIMAÇÕES CSS
// ========================================

const style = document.createElement('style');
style.textContent = `
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-5px); }
        75% { transform: translateX(5px); }
    }
    
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    @keyframes ripple {
        to {
            width: 300px;
            height: 300px;
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);


// ========================================
// INICIALIZAÇÃO
// ========================================

/**
 * Log de inicialização no console
 */
console.log('%c🚀 Portfólio carregado com sucesso!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%c💜 Desenvolvido por [SEU NOME]', 'color: #ec4899; font-size: 14px;');
console.log('%cVersão: 1.0.0', 'color: #94a3b8; font-size: 12px;');


// ========================================
// EXPORTS (caso use módulos)
// ========================================

// Se você estiver usando módulos ES6, pode exportar as funções:
/*
export {
    toggleTheme,
    toggleMenu,
    validateForm,
    smoothScroll
};
*/