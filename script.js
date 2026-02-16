// ===================================
// Smooth Scroll Behavior
// ===================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            if (window.innerWidth <= 768) {
                navMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        }
    });
});

// ===================================
// Mobile Navigation Toggle
// ===================================

const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// ===================================
// Sticky Navbar
// ===================================

const navbar = document.getElementById('navbar');
let lastScrollTop = 0;

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScrollTop = scrollTop;
});

// ===================================
// Scroll to Top Button
// ===================================

const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ===================================
// Testimonials Slider
// ===================================

const testimonialCards = document.querySelectorAll('.testimonial-card');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonialCards.forEach((card, i) => {
        if (i === index) {
            card.classList.add('active');
        } else {
            card.classList.remove('active');
        }
    });
}

function nextTestimonial() {
    currentTestimonial = (currentTestimonial + 1) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

function prevTestimonial() {
    currentTestimonial = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
    showTestimonial(currentTestimonial);
}

nextBtn.addEventListener('click', nextTestimonial);
prevBtn.addEventListener('click', prevTestimonial);

// Auto-slide testimonials every 5 seconds
setInterval(nextTestimonial, 5000);

// ===================================
// Form Validation
// ===================================

const appointmentForm = document.getElementById('appointmentForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const phoneInput = document.getElementById('phone');
const messageInput = document.getElementById('message');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const phoneError = document.getElementById('phoneError');

// Validate Name
function validateName() {
    const nameValue = nameInput.value.trim();
    if (nameValue === '') {
        nameError.textContent = 'Name is required';
        nameInput.style.borderColor = '#E74C3C';
        return false;
    } else if (nameValue.length < 2) {
        nameError.textContent = 'Name must be at least 2 characters';
        nameInput.style.borderColor = '#E74C3C';
        return false;
    } else if (!/^[a-zA-Z\s]+$/.test(nameValue)) {
        nameError.textContent = 'Name can only contain letters';
        nameInput.style.borderColor = '#E74C3C';
        return false;
    } else {
        nameError.textContent = '';
        nameInput.style.borderColor = '#7ED321';
        return true;
    }
}

// Validate Email
function validateEmail() {
    const emailValue = emailInput.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (emailValue === '') {
        emailError.textContent = 'Email is required';
        emailInput.style.borderColor = '#E74C3C';
        return false;
    } else if (!emailRegex.test(emailValue)) {
        emailError.textContent = 'Please enter a valid email address';
        emailInput.style.borderColor = '#E74C3C';
        return false;
    } else {
        emailError.textContent = '';
        emailInput.style.borderColor = '#7ED321';
        return true;
    }
}

// Validate Phone
function validatePhone() {
    const phoneValue = phoneInput.value.trim();
    const phoneRegex = /^[\d\s\-\+\(\)]{10,}$/;
    
    if (phoneValue === '') {
        phoneError.textContent = 'Phone number is required';
        phoneInput.style.borderColor = '#E74C3C';
        return false;
    } else if (!phoneRegex.test(phoneValue)) {
        phoneError.textContent = 'Please enter a valid phone number (min 10 digits)';
        phoneInput.style.borderColor = '#E74C3C';
        return false;
    } else {
        phoneError.textContent = '';
        phoneInput.style.borderColor = '#7ED321';
        return true;
    }
}

// Real-time validation
nameInput.addEventListener('blur', validateName);
emailInput.addEventListener('blur', validateEmail);
phoneInput.addEventListener('blur', validatePhone);

nameInput.addEventListener('input', () => {
    if (nameInput.value.trim() !== '') validateName();
});

emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() !== '') validateEmail();
});

phoneInput.addEventListener('input', () => {
    if (phoneInput.value.trim() !== '') validatePhone();
});

// Form Submit Handler
appointmentForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPhoneValid = validatePhone();
    
    if (isNameValid && isEmailValid && isPhoneValid) {
        // Show success message
        alert('✅ Appointment request sent successfully!\n\nThank you for choosing DermaCare Hospital. Our team will contact you shortly to confirm your appointment.');
        
        // Reset form
        appointmentForm.reset();
        
        // Reset input borders
        nameInput.style.borderColor = '#E0E0E0';
        emailInput.style.borderColor = '#E0E0E0';
        phoneInput.style.borderColor = '#E0E0E0';
        
        // Clear error messages
        nameError.textContent = '';
        emailError.textContent = '';
        phoneError.textContent = '';
    } else {
        // Show error message
        alert('❌ Please correct the errors in the form before submitting.');
    }
});

// ===================================
// Scroll Reveal Animation
// ===================================

function revealOnScroll() {
    const reveals = document.querySelectorAll('.service-card, .doctor-card, .about-content, .appointment-content');
    
    reveals.forEach((element) => {
        const windowHeight = window.innerHeight;
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < windowHeight - elementVisible) {
            element.classList.add('scroll-reveal', 'active');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Initial check on page load
window.addEventListener('load', () => {
    revealOnScroll();
    
    // Add fade-in animation to hero
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.classList.add('fade-in');
    }
});

// ===================================
// Service Cards Hover Effect Enhancement
// ===================================

const serviceCards = document.querySelectorAll('.service-card');

serviceCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
    });
});

// ===================================
// Doctor Cards Hover Effect Enhancement
// ===================================

const doctorCards = document.querySelectorAll('.doctor-card');

doctorCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// ===================================
// Active Navigation Link Highlight
// ===================================

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link');

function highlightNavigation() {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
            navLinks.forEach(link => {
                link.classList.remove('active');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active');
                }
            });
        }
    });
}

window.addEventListener('scroll', highlightNavigation);

// ===================================
// Fade-in Animation on Page Load
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Add animation classes
    const animatedElements = document.querySelectorAll('.service-card, .doctor-card');
    
    animatedElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Preload images
    const images = document.querySelectorAll('img[loading="lazy"]');
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.src;
                    img.classList.add('loaded');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        images.forEach(img => imageObserver.observe(img));
    }
});

// ===================================
// Keyboard Accessibility
// ===================================

// Add keyboard navigation for testimonial slider
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevTestimonial();
    } else if (e.key === 'ArrowRight') {
        nextTestimonial();
    }
});

// ===================================
// Performance Optimization
// ===================================

// Debounce function for scroll events
function debounce(func, wait = 10, immediate = true) {
    let timeout;
    return function() {
        const context = this, args = arguments;
        const later = function() {
            timeout = null;
            if (!immediate) func.apply(context, args);
        };
        const callNow = immediate && !timeout;
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
        if (callNow) func.apply(context, args);
    };
}

// Apply debounce to scroll events
window.addEventListener('scroll', debounce(revealOnScroll));
window.addEventListener('scroll', debounce(highlightNavigation));

// ===================================
// Console Welcome Message
// ===================================

console.log('%c🏥 DermaCare Hospital Website', 'color: #4A90E2; font-size: 20px; font-weight: bold;');
console.log('%cWelcome to DermaCare - Your Trusted Partner in Skin Health', 'color: #7ED321; font-size: 14px;');
console.log('%cWebsite loaded successfully! ✅', 'color: #2C5F8D; font-size: 12px;');
