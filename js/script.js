// Premium Dark Theme Portfolio Website - JavaScript
// Author: Shah Fahad

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all features
    initTypingEffect();
    initSmoothScrolling();
    initScrollReveal();
    initProfileGlow();
    initProjectHoverEffects();
    initMobileMenu();
    initBackToTop();
    initFormSubmission();
    initSocialLinks();
});

// Animated Typing Effect
function initTypingEffect() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;
    
    const words = [
        'Aspiring Full-Stack Web Developer',
        'Web Developer',
        'Programmer',
        'Creator'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 100;
    const deletingSpeed = 50;
    const pauseBetweenWords = 2000;
    
    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            charIndex--;
            typingText.textContent = currentWord.substring(0, charIndex);
        } else {
            charIndex++;
            typingText.textContent = currentWord.substring(0, charIndex);
        }
        
        let typeSpeed = isDeleting ? deletingSpeed : typingSpeed;
        
        // If word is complete
        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = pauseBetweenWords;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500; // Wait before next word
        }
        
        setTimeout(type, typeSpeed);
    }
    
    // Start the typing effect after a small delay
    setTimeout(type, 1000);
}

// Smooth Scrolling for navigation links
function initSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Get the target section ID
            const targetId = this.getAttribute('href');
            
            // Skip if it's a mailto: link
            if (targetId.startsWith('mailto:')) return;
            
            e.preventDefault();
            
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Scroll Reveal Animations
function initScrollReveal() {
    const revealElements = document.querySelectorAll('.section-header h2, .about-text p, .skill-category, .project-card, .timeline-item, .certificate-card, .contact-item');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        revealObserver.observe(el);
    });
}

// Profile Image Glow Effect
function initProfileGlow() {
    const profileImage = document.querySelector('.profile-image');
    if (!profileImage) return;
    
    // Already handled in CSS on hover
    // This JS adds a subtle glow on page load
    profileImage.style.transition = 'transform 0.5s ease, box-shadow 0.5s ease';
    
    // Hover effect is handled via CSS, but we can add a subtle initial glow
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.boxShadow = '0 0 30px rgba(59, 130, 246, 0.3), 0 0 60px rgba(139, 92, 246, 0.2)';
            }
        });
    }, { threshold: 0.5 });
    
    observer.observe(profileImage);
}

// Project Card Hover Effects
function initProjectHoverEffects() {
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
            this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.3)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = '';
            this.style.boxShadow = '';
        });
    });
}

// Mobile Hamburger Menu
function initMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (!hamburger || !navLinks) return;
    
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        
        // Toggle hamburger animation
        const spans = this.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
        } else {
            spans[0].style.transform = 'rotate(0) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0, 0)';
        }
    });
    
    // Close menu when a link is clicked
    const navLinksAnchors = navLinks.querySelectorAll('a');
    navLinksAnchors.forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            const spans = hamburger.querySelectorAll('span');
            spans[0].style.transform = 'rotate(0) translate(0, 0)';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'rotate(0) translate(0, 0)';
        });
    });
}

// Back to Top Button
function initBackToTop() {
    const backToTopBtn = document.getElementById('back-to-top');
    
    if (!backToTopBtn) return;
    
    // Show/hide button based on scroll position
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 500) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    // Smooth scroll to top when clicked
    backToTopBtn.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Contact Form Submission
function initFormSubmission() {
    const form = document.querySelector('.contact-form');
    
    if (!form) return;
    
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = form.querySelector('input[type="text"]').value;
        const email = form.querySelector('input[type="email"]').value;
        const message = form.querySelector('textarea').value;
        
        // Simple validation
        if (!name || !email || !message) {
            showFormMessage('Please fill in all fields', 'error');
            return;
        }
        
        // Show success message
        showFormMessage('Message sent successfully!', 'success');
        
        // Reset form
        form.reset();
    });
}

function showFormMessage(message, type) {
    // Create message element
    const msgElement = document.createElement('div');
    msgElement.className = `form-message ${type}`;
    msgElement.textContent = message;
    msgElement.style.padding = '1rem';
    msgElement.style.borderRadius = '4px';
    msgElement.style.marginTop = '1rem';
    msgElement.style.fontSize = '0.9rem';
    
    if (type === 'success') {
        msgElement.style.background = 'rgba(6, 214, 160, 0.2)';
        msgElement.style.color = '#06d6a0';
        msgElement.style.border = '1px solid #06d6a0';
    } else {
        msgElement.style.background = 'rgba(249, 115, 22, 0.2)';
        msgElement.style.color = '#f97316';
        msgElement.style.border = '1px solid #f97316';
    }
    
    // Find the form and insert message
    const form = document.querySelector('.contact-form');
    if (form.lastElementChild.className !== 'form-message') {
        form.appendChild(msgElement);
    }
    
    // Remove message after 3 seconds
    setTimeout(() => {
        msgElement.remove();
    }, 3000);
}

// Functional Social Links
function initSocialLinks() {
    const socialLinks = document.querySelectorAll('.social-icons a, .footer-links a');
    
    socialLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Links with target attribute already work
            // We just ensure they have proper accessibility
            const ariaLabel = this.getAttribute('aria-label') || 'Link';
            this.setAttribute('aria-label', ariaLabel);
        });
    });
}