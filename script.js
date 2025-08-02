// Design Space Website JavaScript

// DOM Elements
const elements = {
    mobileMenu: document.getElementById('mobile-nav'),
    menuToggle: document.getElementById('menu-toggle'),
    backToTop: document.getElementById('back-to-top'),
    servicesGrid: document.getElementById('services-grid'),
    categoryFilter: document.getElementById('category-filter'),
    portfolioGrid: document.getElementById('portfolio-grid'),
    testimonialsGrid: document.getElementById('testimonials-grid'),
    contactForm: document.getElementById('contact-form')
};

// State
let currentFilter = 'All';
let isMenuOpen = false;

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupEventListeners();
    renderServices();
    renderPortfolio();
    renderTestimonials();
    setupScrollAnimations();
    setupSmoothScroll();
}

// Event Listeners
function setupEventListeners() {
    // Mobile menu toggle
    if (elements.menuToggle) {
        elements.menuToggle.addEventListener('click', toggleMobileMenu);
    }

    // Contact buttons (WhatsApp & Instagram)
    setupContactButtons();

    // Back to top button
    if (elements.backToTop) {
        elements.backToTop.addEventListener('click', scrollToTop);
    }

    // Scroll events
    window.addEventListener('scroll', handleScroll);

    // Contact form
    if (elements.contactForm) {
        elements.contactForm.addEventListener('submit', handleContactForm);
    }

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        if (isMenuOpen && !e.target.closest('.mobile-nav') && !e.target.closest('.menu-btn')) {
            closeMobileMenu();
        }
    });

    // Mobile navigation links
    document.querySelectorAll('.mobile-nav-link').forEach(link => {
        link.addEventListener('click', () => {
            closeMobileMenu();
        });
    });
}

// Mobile Menu Functions
function toggleMobileMenu() {
    isMenuOpen = !isMenuOpen;
    if (isMenuOpen) {
        openMobileMenu();
    } else {
        closeMobileMenu();
    }
}

function openMobileMenu() {
    elements.mobileMenu.classList.add('active');
    elements.menuToggle.innerHTML = '<i class="fas fa-times"></i>';
    document.body.style.overflow = 'hidden';
    isMenuOpen = true;
}

function closeMobileMenu() {
    elements.mobileMenu.classList.remove('active');
    elements.menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    document.body.style.overflow = 'auto';
    isMenuOpen = false;
}

// Contact Functions
function setupContactButtons() {
    // WhatsApp buttons
    const whatsappButtons = document.querySelectorAll('#whatsapp-btn, .mobile-whatsapp, .contact-whatsapp, .footer-whatsapp, .whatsapp-social');
    whatsappButtons.forEach(btn => {
        btn.addEventListener('click', openWhatsApp);
    });

    // Instagram buttons  
    const instagramButtons = document.querySelectorAll('#instagram-btn, .mobile-instagram, .contact-instagram, .footer-instagram, .instagram-social');
    instagramButtons.forEach(btn => {
        btn.addEventListener('click', openInstagram);
    });
}

function openWhatsApp() {
    const message = encodeURIComponent("مرحباً! أريد الاستفسار عن خدمات التصميم");
    const url = `https://wa.me/${portfolioData.whatsapp}?text=${message}`;
    window.open(url, '_blank');
}

function openInstagram() {
    const url = `https://instagram.com/${portfolioData.instagram}`;
    window.open(url, '_blank');
}

// Render Functions
function renderServices() {
    if (!elements.servicesGrid) return;

    const servicesHTML = portfolioData.services.map(service => {
        return `
            <div class="service-card fade-in">
                <div class="service-icon">
                    <i class="${service.icon}"></i>
                </div>
                <h3>${service.title}</h3>
                <p>${service.description}</p>
                <div class="service-footer">
                    <span class="service-price">${service.price}</span>
                    <button class="btn-service" onclick="openWhatsApp()">اطلب الآن</button>
                </div>
            </div>
        `;
    }).join('');

    elements.servicesGrid.innerHTML = servicesHTML;
}

function renderPortfolio() {
    if (!elements.portfolioGrid || !elements.categoryFilter) return;

    // Render filter buttons
    const categories = ['All', ...new Set(portfolioData.portfolio.map(item => item.category))];
    const filterHTML = categories.map(category => {
        const displayName = category === 'All' ? 'الكل' : category;
        const activeClass = category === currentFilter ? 'active' : '';
        return `
            <button class="filter-btn ${activeClass}" onclick="filterPortfolio('${category}')">
                ${displayName}
            </button>
        `;
    }).join('');

    elements.categoryFilter.innerHTML = filterHTML;

    // Render portfolio items
    renderPortfolioItems();
}

function renderPortfolioItems() {
    const filteredItems = currentFilter === 'All' 
        ? portfolioData.portfolio 
        : portfolioData.portfolio.filter(item => item.category === currentFilter);

    const portfolioHTML = portfolioData.portfolio.map(item => {
        const isVisible = currentFilter === 'All' || item.category === currentFilter;
        const hiddenClass = isVisible ? '' : 'hidden';
        
        return `
            <div class="portfolio-item fade-in ${hiddenClass}">
                <div class="portfolio-image">
                    <img src="${item.image}" alt="${item.title}" loading="lazy">
                    <div class="portfolio-overlay">
                        <button class="overlay-btn">
                            <i class="fas fa-external-link-alt"></i>
                        </button>
                    </div>
                </div>
                <div class="portfolio-content">
                    <div class="portfolio-header">
                        <h3 class="portfolio-title">${item.title}</h3>
                        <span class="portfolio-category">${item.category}</span>
                    </div>
                    <p class="portfolio-description">${item.description}</p>
                </div>
            </div>
        `;
    }).join('');

    elements.portfolioGrid.innerHTML = portfolioHTML;
}

function renderTestimonials() {
    if (!elements.testimonialsGrid) return;

    const testimonialsHTML = portfolioData.testimonials.map(testimonial => {
        const stars = Array(testimonial.rating).fill('<i class="fas fa-star star"></i>').join('');
        
        return `
            <div class="testimonial-card fade-in">
                <div class="testimonial-header">
                    <i class="fas fa-quote-right quote-icon"></i>
                    <div class="stars">${stars}</div>
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <div class="testimonial-author">
                    <h4 class="author-name">${testimonial.name}</h4>
                    <p class="author-role">${testimonial.role}</p>
                </div>
            </div>
        `;
    }).join('');

    elements.testimonialsGrid.innerHTML = testimonialsHTML;
}

// Portfolio Filter Function
function filterPortfolio(category) {
    currentFilter = category;
    
    // Update active button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    // Update portfolio display
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        const itemCategory = item.querySelector('.portfolio-category').textContent;
        
        if (category === 'All' || itemCategory === category) {
            item.classList.remove('hidden');
        } else {
            item.classList.add('hidden');
        }
    });
}

// Scroll Functions
function handleScroll() {
    const scrollY = window.scrollY;
    
    // Back to top button
    if (scrollY > 300) {
        elements.backToTop.classList.add('visible');
    } else {
        elements.backToTop.classList.remove('visible');
    }
    
    // Header background on scroll
    const header = document.getElementById('header');
    if (scrollY > 100) {
        header.style.background = 'rgba(255, 255, 255, 0.98)';
        header.style.backdropFilter = 'blur(15px)';
    } else {
        header.style.background = 'rgba(255, 255, 255, 0.95)';
        header.style.backdropFilter = 'blur(10px)';
    }
    
    // Animate elements on scroll
    animateOnScroll();
}

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

function setupSmoothScroll() {
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const offsetTop = target.offsetTop - 80; // Account for fixed header
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Animation Functions
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all fade-in elements
    document.querySelectorAll('.fade-in').forEach(el => {
        observer.observe(el);
    });
}

function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Form Handling
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const data = {
        name: formData.get('name'),
        email: formData.get('email'),
        project: formData.get('project'),
        message: formData.get('message')
    };
    
    // Show loading state
    const submitBtn = e.target.querySelector('.btn-submit');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'جاري الإرسال...';
    submitBtn.disabled = true;
    
    // Simulate form submission (replace with actual API call)
    setTimeout(() => {
        showSuccessMessage('تم إرسال رسالتك بنجاح! سأتواصل معك قريباً.');
        e.target.reset();
        
        // Restore button
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Open WhatsApp with message
        const whatsappMessage = `مرحباً! اسمي ${data.name}، أريد الاستفسار عن ${data.project}. ${data.message}`;
        const encodedMessage = encodeURIComponent(whatsappMessage);
        window.open(`https://wa.me/${portfolioData.whatsapp}?text=${encodedMessage}`, '_blank');
        
    }, 1000);
}

function showSuccessMessage(message) {
    const existingMessage = document.querySelector('.success-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'success-message';
    messageDiv.textContent = message;
    
    elements.contactForm.insertBefore(messageDiv, elements.contactForm.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

function showErrorMessage(message) {
    const existingMessage = document.querySelector('.error-message');
    if (existingMessage) {
        existingMessage.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'error-message';
    messageDiv.textContent = message;
    
    elements.contactForm.insertBefore(messageDiv, elements.contactForm.firstChild);
    
    // Remove message after 5 seconds
    setTimeout(() => {
        messageDiv.remove();
    }, 5000);
}

// Utility Functions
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

// Performance optimized scroll handler
const debouncedHandleScroll = debounce(handleScroll, 10);
window.addEventListener('scroll', debouncedHandleScroll);

// Lazy loading for images
function setupLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => {
            img.classList.add('lazy');
            imageObserver.observe(img);
        });
    }
}

// Initialize lazy loading when DOM is ready
document.addEventListener('DOMContentLoaded', setupLazyLoading);

// Service button functionality
function requestService(serviceId) {
    const service = portfolioData.services.find(s => s.id === serviceId);
    if (service) {
        const message = `مرحباً! أريد طلب خدمة ${service.title}`;
        const encodedMessage = encodeURIComponent(message);
        window.open(`https://wa.me/${portfolioData.whatsapp}?text=${encodedMessage}`, '_blank');
    }
}

// Keyboard navigation support
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && isMenuOpen) {
        closeMobileMenu();
    }
});

// Theme handling (future feature)
function initializeTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        document.body.classList.add(savedTheme);
    }
}

// Error handling for images
document.addEventListener('error', function(e) {
    if (e.target.tagName === 'IMG') {
        e.target.style.display = 'none';
        console.log('Image failed to load:', e.target.src);
    }
}, true);

// Console welcome message
console.log(`
🎨 مرحباً بك في موقع design_space!
✨ تم تطوير هذا الموقع بتقنيات حديثة
📱 متوافق مع جميع الأجهزة
🚀 أداء محسّن للسرعة

للتواصل: @${portfolioData.instagram}
`);

// Export functions for global access
window.filterPortfolio = filterPortfolio;
window.openWhatsApp = openWhatsApp;
window.openInstagram = openInstagram;
window.requestService = requestService;