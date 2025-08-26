// Variables globales
let currentContactType = '';

// Initialisation
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeSmoothScrolling();
    initializeAnimations();
});

// Navigation mobile
function initializeNavigation() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Fermer le menu mobile lors du clic sur un lien
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Fermer le menu mobile lors du clic à l'extérieur
        document.addEventListener('click', function(event) {
            if (!hamburger.contains(event.target) && !navMenu.contains(event.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Défilement fluide
function initializeSmoothScrolling() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Compensation pour la navbar fixe
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animations et effets
function initializeAnimations() {
    // Effet de parallaxe léger pour l'arrière-plan
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const backgroundImage = document.querySelector('.background-image');
        if (!backgroundImage) {
            const speed = scrolled * 0.2;
            backgroundImage.style.transform = `translateY(${speed}px)`;
        }
    });

    // Animation des cartes au scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observer les éléments à animer
    const animatedElements = document.querySelectorAll('.mission-card, .objective-card, .subject-card, .pricing-card, .service-card, .contact-card, .assistance-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Formulaires de contact
function openContactForm(type) {
    currentContactType = type;
    const modal = document.getElementById('contactModal');
    const modalTitle = document.getElementById('modalTitle');
    const submitBtn = document.getElementById('submitBtn');

    if (type === 'whatsapp') {
        modalTitle.innerHTML = '<i class="fab fa-whatsapp"></i> Contactez-nous via WhatsApp';
        submitBtn.innerHTML = '<i class="fab fa-whatsapp"></i> Envoyer via WhatsApp';
        submitBtn.style.background = '#25D366';
    } else if (type === 'email') {
        modalTitle.innerHTML = '<i class="fas fa-envelope"></i> Contactez-nous par Email';
        submitBtn.innerHTML = '<i class="fas fa-envelope"></i> Envoyer par Email';
        submitBtn.style.background = '#ffd700';
        submitBtn.style.color = '#0f1419';
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';

    // Animation d'ouverture
    setTimeout(() => {
        modal.querySelector('.modal-content').style.transform = 'translateY(0)';
        modal.querySelector('.modal-content').style.opacity = '1';
    }, 10);
}

function closeContactForm() {
    const modal = document.getElementById('contactModal');
    const modalContent = modal.querySelector('.modal-content');

    // Animation de fermeture
    modalContent.style.transform = 'translateY(-50px)';
    modalContent.style.opacity = '0';

    setTimeout(() => {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';

        // Réinitialiser le formulaire
        document.getElementById('contactForm').reset();
    }, 300);
}

// Gestion de la soumission du formulaire
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const level = document.getElementById('level').value;
    const message = document.getElementById('message').value.trim();

    if (!name || !level || !message) {
        showNotification('Veuillez remplir tous les champs', 'error');
        return;
    }

    if (currentContactType === 'whatsapp') {
        sendWhatsAppMessage(name, level, message);
    } else if (currentContactType === 'email') {
        sendEmail(name, level, message);
    }
});

function sendWhatsAppMessage(name, level, message) {
    const phoneNumber = '237678208073';
    const whatsappMessage = `🎓 *G.R.I.F.G.T - Demande d'information*\n\n` +
        `👤 *Nom :* ${name}\n` +
        `📚 *Niveau :* ${level}\n` +
        `💬 *Message :*\n${message}\n\n` +
        `_Envoyé depuis le site G.R.I.F.G.T_`;

    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    // Ouvrir WhatsApp
    window.open(whatsappUrl, '_blank');

    // Fermer le modal et afficher une notification
    closeContactForm();
    showNotification('Redirection vers WhatsApp...', 'success');
}

function sendEmail(name, level, message) {
    const subject = `G.R.I.F.G.T - Demande d'information de ${name}`;
    const body = `Bonjour,\n\n` +
        `Je vous contacte depuis le site G.R.I.F.G.T pour obtenir des informations.\n\n` +
        `Nom : ${name}\n` +
        `Niveau d'études : ${level}\n\n` +
        `Message :\n${message}\n\n` +
        `Cordialement,\n${name}`;

    const mailtoUrl = `mailto:salomonnyambi@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // Ouvrir le client email
    window.location.href = mailtoUrl;

    // Fermer le modal et afficher une notification
    closeContactForm();
    showNotification('Ouverture de votre client email...', 'success');
}

// Appels téléphoniques
function makeCall(phoneNumber) {
    const confirmMessage = `Voulez-vous appeler le ${phoneNumber} ?`;

    if (confirm(confirmMessage)) {
        // Créer un lien tel: et le cliquer
        const telLink = document.createElement('a');
        telLink.href = `tel:${phoneNumber}`;
        telLink.style.display = 'none';
        document.body.appendChild(telLink);
        telLink.click();
        document.body.removeChild(telLink);

        showNotification('Lancement de l\'appel...', 'success');
    }
}

// Système de notifications
function showNotification(message, type = 'info') {
    // Supprimer les notifications existantes
    const existingNotifications = document.querySelectorAll('.notification');
    existingNotifications.forEach(notif => notif.remove());

    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;

    // Styles de la notification
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        z-index: 3000;
        transform: translateX(400px);
        transition: transform 0.3s ease;
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.2);
    `;

    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        gap: 0.5rem;
    `;

    document.body.appendChild(notification);

    // Animation d'entrée
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 10);

    // Suppression automatique
    setTimeout(() => {
        notification.style.transform = 'translateX(400px)';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    switch (type) {
        case 'success':
            return 'fa-check-circle';
        case 'error':
            return 'fa-exclamation-circle';
        case 'warning':
            return 'fa-exclamation-triangle';
        default:
            return 'fa-info-circle';
    }
}

function getNotificationColor(type) {
    switch (type) {
        case 'success':
            return 'rgba(76, 175, 80, 0.9)';
        case 'error':
            return 'rgba(244, 67, 54, 0.9)';
        case 'warning':
            return 'rgba(255, 152, 0, 0.9)';
        default:
            return 'rgba(33, 150, 243, 0.9)';
    }
}

// Fermer le modal en cliquant à l'extérieur
window.addEventListener('click', function(event) {
    const modal = document.getElementById('contactModal');
    if (event.target === modal) {
        closeContactForm();
    }
});

// Fermer le modal avec la touche Escape
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        const modal = document.getElementById('contactModal');
        if (modal.style.display === 'block') {
            closeContactForm();
        }
    }
});

// Gestion du redimensionnement de la fenêtre
window.addEventListener('resize', function() {
    const navMenu = document.querySelector('.nav-menu');
    const hamburger = document.querySelector('.hamburger');

    if (window.innerWidth > 768) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Effet de navbar au scroll
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 100) {
        navbar.style.background = 'rgba(15, 20, 25, 0.95)';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.3)';
    } else {
        navbar.style.background = '';
        navbar.style.boxShadow = '';
    }
});

// Préchargement des images
function preloadImages() {
    const imageUrls = [
        'public/IMG-20250824-WA0070(1).jpg'
    ];

    imageUrls.forEach(url => {
        const img = new Image();
        img.src = url;
    });
}

// Initialiser le préchargement
document.addEventListener('DOMContentLoaded', preloadImages);

// Gestion des erreurs
window.addEventListener('error', function(e) {
    console.error('Erreur détectée:', e.error);
    showNotification('Une erreur s\'est produite', 'error');
});

// Performance: Debounce pour les événements de scroll
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Optimiser les événements de scroll
const optimizedScrollHandler = debounce(function() {
    // Logique de scroll optimisée déjà implémentée ci-dessus
}, 10);

// Effet de typing pour le titre principal
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';

    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }

    type();
}

// Animation du titre au chargement
window.addEventListener('load', function() {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
    }
});

// Effet de particules léger (optionnel)
function createParticles() {
    const particlesContainer = document.createElement('div');
    particlesContainer.className = 'particles-container';
    particlesContainer.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        pointer-events: none;
        z-index: -1;
    `;

    document.body.appendChild(particlesContainer);

    for (let i = 0; i < 20; i++) {
        createParticle(particlesContainer);
    }
}

function createParticle(container) {
    const particle = document.createElement('div');
    particle.style.cssText = `
        position: absolute;
        width: 2px;
        height: 2px;
        background: rgba(255, 215, 0, 0.3);
        border-radius: 50%;
        animation: float ${Math.random() * 10 + 10}s infinite linear;
        left: ${Math.random() * 100}%;
        top: ${Math.random() * 100}%;
    `;

    container.appendChild(particle);
}

// CSS pour l'animation des particules
const particleStyle = document.createElement('style');
particleStyle.textContent = `
    @keyframes float {
        0% { transform: translateY(0) rotate(0deg); opacity: 0; }
        10% { opacity: 1; }
        90% { opacity: 1; }
        100% { transform: translateY(-100vh) rotate(360deg); opacity: 0; }
    }
`;
document.head.appendChild(particleStyle);

// Initialiser les particules (optionnel, peut être désactivé pour de meilleures performances)
// createParticles();

// Validation des formulaires en temps réel
document.addEventListener('input', function(e) {
    if (e.target.matches('#name, #level, #message')) {
        validateField(e.target);
    }
});

function validateField(field) {
    const value = field.value.trim();
    let isValid = true;
    let message = '';

    switch (field.id) {
        case 'name':
            isValid = value.length >= 2;
            message = isValid ? '' : 'Le nom doit contenir au moins 2 caractères';
            break;
        case 'level':
            isValid = value !== '';
            message = isValid ? '' : 'Veuillez sélectionner un niveau';
            break;
        case 'message':
            isValid = value.length >= 10;
            message = isValid ? '' : 'Le message doit contenir au moins 10 caractères';
            break;
    }

    // Appliquer les styles de validation
    if (isValid) {
        field.style.borderColor = 'rgba(76, 175, 80, 0.5)';
        field.style.boxShadow = '0 0 5px rgba(76, 175, 80, 0.3)';
    } else {
        field.style.borderColor = 'rgba(244, 67, 54, 0.5)';
        field.style.boxShadow = '0 0 5px rgba(244, 67, 54, 0.3)';
    }

    // Afficher/masquer le message d'erreur
    let errorElement = field.parentNode.querySelector('.field-error');
    if (!isValid && message) {
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'field-error';
            errorElement.style.cssText = `
                color: #f44336;
                font-size: 0.8rem;
                margin-top: 0.5rem;
                opacity: 0;
                transition: opacity 0.3s ease;
            `;
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
        setTimeout(() => errorElement.style.opacity = '1', 10);
    } else if (errorElement) {
        errorElement.style.opacity = '0';
        setTimeout(() => errorElement.remove(), 300);
    }

    return isValid;
}

// Amélioration de l'accessibilité
document.addEventListener('keydown', function(e) {
    // Navigation au clavier dans les cartes
    if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.classList.contains('contact-card')) {
            e.preventDefault();
            e.target.click();
        } else if (e.target.classList.contains('assistance-card')) {
            e.preventDefault();
            e.target.click();
        }
    }
});

// Ajouter des attributs d'accessibilité
document.addEventListener('DOMContentLoaded', function() {
    // Rendre les cartes focusables
    document.querySelectorAll('.contact-card, .assistance-card').forEach(card => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'button');
    });

    // Ajouter des labels aria
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.setAttribute('aria-hidden', 'true');
        modal.setAttribute('role', 'dialog');
        modal.setAttribute('aria-labelledby', 'modalTitle');
    }
});

// Mise à jour de l'état du modal pour l'accessibilité
function updateModalAccessibility(isOpen) {
    const modal = document.getElementById('contactModal');
    if (modal) {
        modal.setAttribute('aria-hidden', isOpen ? 'false' : 'true');

        if (isOpen) {
            // Focus sur le premier champ du formulaire
            setTimeout(() => {
                const firstInput = modal.querySelector('input, select, textarea');
                if (firstInput) firstInput.focus();
            }, 100);
        }
    }
}

// Mettre à jour les fonctions d'ouverture/fermeture du modal
const originalOpenContactForm = openContactForm;
openContactForm = function(type) {
    originalOpenContactForm(type);
    updateModalAccessibility(true);
};

const originalCloseContactForm = closeContactForm;
closeContactForm = function() {
    originalCloseContactForm();
    updateModalAccessibility(false);
};

// Présentation console unique
document.addEventListener("DOMContentLoaded", () => {
    const message = `
%c👋 Bienvenue sur le site G.R.I.F.G.T

🎓 Description :
Ce site est une plateforme éducative dédiée à l'accompagnement scolaire et universitaire.

👨‍💻 Créateur :
Matip Kevin William

📞 WhatsApp :
https://wa.me/+237670078114

📧 Email :
kevinwilliammkd@gmail.com

🚀 Merci de votre visite et bonne navigation !
    `;

    console.log(
        message,
        "color: red; font-size:18px; font-weight:bold;", // Titre
        // "color: white; font-size:14px;", // Description
        // "color: gold; font-size:14px; font-weight:bold;", // Créateur
        // "color: lightblue; font-size:14px;", // WhatsApp
        // "color: lightblue; font-size:14px;", // Email
        // "color: white; font-size:14px;" // Fin
    );
});

// Animation étoiles scintillantes
const canvas = document.getElementById("starCanvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let stars = [];

for (let i = 0; i < 120; i++) {
    stars.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2,
        alpha: Math.random(),
        speed: Math.random() * 0.02 + 0.005
    });
}

function drawStars() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(star => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 215, 0, ${star.alpha})`; // doré translucide
        ctx.fill();

        // scintillement
        star.alpha += star.speed;
        if (star.alpha <= 0.1 || star.alpha >= 1) star.speed *= -1;
    });
    requestAnimationFrame(drawStars);
}
drawStars();

window.addEventListener("resize", () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});