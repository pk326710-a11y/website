/* ============================================
   PORTFOLIO WEBSITE - JAVASCRIPT
   Handles smooth scrolling, form submission,
   and interactive features
   ============================================ */

// ============================================
// 1. NAVIGATION SMOOTH SCROLL
// ============================================

// Get all navigation links
const navLinks = document.querySelectorAll('.nav-link');

// Add click event listener to each navigation link
navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        // Get the target section id from href attribute
        const targetId = this.getAttribute('href');
        
        // Prevent default jump behavior
        e.preventDefault();
        
        // Find the target element
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            // Scroll to the target section smoothly
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            
            // Close mobile menu if open (for responsive design)
            closeNavMenu();
        }
    });
});

// Function to close navigation menu
function closeNavMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.remove('active');
    }
}

// ============================================
// 2. FORM SUBMISSION HANDLING
// ============================================

// Get the contact form element
const contactForm = document.getElementById('contactForm');

// Add submit event listener to handle form submission
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        // Prevent default form submission behavior
        e.preventDefault();
        
        // Get form input values
        const nameInput = this.querySelector('input[type="text"]').value;
        const emailInput = this.querySelector('input[type="email"]').value;
        const messageInput = this.querySelector('textarea').value;
        
        // Validate form fields are not empty
        if (nameInput.trim() && emailInput.trim() && messageInput.trim()) {
            // Show success message
            showFormMessage('Thank you! Your message has been sent successfully. I\'ll get back to you soon!', 'success');
            
            // Reset form fields
            this.reset();
        } else {
            // Show error message if any field is empty
            showFormMessage('Please fill in all fields.', 'error');
        }
    });
}

// Function to display form submission messages
function showFormMessage(message, type) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.className = `form-message ${type}`;
    messageDiv.textContent = message;
    
    // Add styling
    messageDiv.style.cssText = `
        padding: 12px 15px;
        margin-bottom: 15px;
        border-radius: 8px;
        background: ${type === 'success' ? '#d1fae5' : '#fee2e2'};
        color: ${type === 'success' ? '#065f46' : '#991b1b'};
        border: 1px solid ${type === 'success' ? '#a7f3d0' : '#fecaca'};
        animation: slideDown 0.3s ease;
    `;
    
    // Insert message at the top of the form
    contactForm.insertBefore(messageDiv, contactForm.firstChild);
    
    // Remove message after 4 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideUp 0.3s ease';
        setTimeout(() => messageDiv.remove(), 300);
    }, 4000);
}

// ============================================
// 3. SCROLL ANIMATION EFFECTS
// ============================================

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,          // Trigger when 10% of element is visible
    rootMargin: '0px 0px -100px 0px'
};

// Create an intersection observer
const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        // Check if element is visible
        if (entry.isIntersecting) {
            // Add animation class
            entry.target.classList.add('animate');
            // Stop observing this element once animated
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// ============================================
// 4. PAGE LOAD ANIMATIONS
// ============================================

// Wait for page to fully load
document.addEventListener('DOMContentLoaded', function() {
    // Animate skill cards on page load
    const skillCards = document.querySelectorAll('.skill-card');
    const infoCards = document.querySelectorAll('.info-card');
    const contactCards = document.querySelectorAll('.contact-card');
    
    // Observe all cards for animation
    skillCards.forEach(card => observer.observe(card));
    infoCards.forEach(card => observer.observe(card));
    contactCards.forEach(card => observer.observe(card));
});

// ============================================
// 5. ACTIVE NAVIGATION LINK HIGHLIGHTING
// ============================================

// Function to update active navigation link based on scroll position
function updateActiveNavLink() {
    // Get all sections
    const sections = document.querySelectorAll('section');
    
    // Get current scroll position
    let currentScroll = window.scrollY + 100;
    
    // Check each section
    sections.forEach(section => {
        const sectionId = section.getAttribute('id');
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        const sectionBottom = sectionTop + sectionHeight;
        
        // Check if current scroll is within section bounds
        if (currentScroll >= sectionTop && currentScroll < sectionBottom) {
            // Remove active class from all nav links
            navLinks.forEach(link => {
                link.classList.remove('active');
            });
            
            // Add active class to current section's nav link
            const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });
}

// Listen to scroll events
window.addEventListener('scroll', updateActiveNavLink);

// ============================================
// 6. SMOOTH SCROLL TO TOP FOR CTA BUTTON
// ============================================

// Get the CTA button
const ctaButton = document.querySelector('.cta-button');

// Add click event to CTA button
if (ctaButton) {
    ctaButton.addEventListener('click', function(e) {
        // Find contact section
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            // Scroll to contact section
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
}

// ============================================
// 7. KEYBOARD NAVIGATION SUPPORT
// ============================================

// Handle keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Press 'C' to scroll to contact section
    if (event.key === 'c' || event.key === 'C') {
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
    
    // Press 'Home' to scroll to top
    if (event.key === 'Home') {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }
});

// ============================================
// 8. ADD CSS ANIMATION STYLES DYNAMICALLY
// ============================================

// Create and inject animation styles
const style = document.createElement('style');
style.textContent = `
    /* Animation for scroll effects */
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateY(-10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateY(0);
        }
        to {
            opacity: 0;
            transform: translateY(-10px);
        }
    }
    
    /* Add active state styling for nav links */
    .nav-link.active::after {
        width: 100%;
        background: var(--secondary-color);
    }
    
    /* Animate cards on scroll */
    .skill-card,
    .info-card,
    .contact-card {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease;
    }
    
    .skill-card.animate,
    .info-card.animate,
    .contact-card.animate {
        opacity: 1;
        transform: translateY(0);
    }
`;

// Append styles to document head
document.head.appendChild(style);

// ============================================
// 9. EMAIL LINK FALLBACK
// ============================================

// For browsers that don't support mailto or smooth scroll
const emailLink = document.querySelector('a[href="mailto:pk326710@gmail.com"]');
if (emailLink) {
    emailLink.addEventListener('click', function(e) {
        // Create email subject and body
        const subject = encodeURIComponent('Hello Piyush');
        const body = encodeURIComponent('Hi,\n\nI would like to connect with you!\n\nBest regards');
        
        // Open email client via mailto
        window.location.href = `mailto:pk326710@gmail.com?subject=${subject}&body=${body}`;
    });
}

// ============================================
// 10. RESPONSIVE BEHAVIOR
// ============================================

// Optional: Add responsive behavior for mobile menu (if needed for future expansion)
let isMobileView = window.innerWidth <= 768;

window.addEventListener('resize', function() {
    const wasMobileView = isMobileView;
    isMobileView = window.innerWidth <= 768;
    
    // Handle view changes if needed
    if (wasMobileView !== isMobileView) {
        console.log('Device view changed. Mobile:', isMobileView);
        // Add any additional responsive logic here
    }
});

// ============================================
// 11. CONSOLE MESSAGE
// ============================================

// Print a welcome message in console
console.log('%cWelcome to Piyush Kumar\'s Portfolio!', 'color: #6366f1; font-size: 16px; font-weight: bold;');
console.log('%cFeel free to explore and get in touch via email or GitHub!', 'color: #ec4899; font-size: 14px;');
console.log('%cEmail: pk326710@gmail.com', 'color: #64748b;');
console.log('%cGitHub: https://github.com/pk326710-a11y', 'color: #64748b;');
