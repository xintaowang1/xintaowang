// ============================================
// FAQ Accordion Functionality
// ============================================
document.addEventListener('DOMContentLoaded', function() {
    'use strict';

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(function(item) {
        const question = item.querySelector('.faq-question');
        
        if (question) {
            question.addEventListener('click', function() {
                // Close other open items
                faqItems.forEach(function(otherItem) {
                    if (otherItem !== item && otherItem.classList.contains('active')) {
                        otherItem.classList.remove('active');
                    }
                });
                
                // Toggle current item
                item.classList.toggle('active');
            });
        }
    });

    // Enhanced Contact Form Submission
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData.entries());
            
            // Basic validation
            let isValid = true;
            const requiredFields = ['name', 'email', 'inquiry-type', 'subject', 'message'];
            
            requiredFields.forEach(function(field) {
                const input = contactForm.querySelector(`[name="${field}"]`);
                if (input && !data[field]?.trim()) {
                    isValid = false;
                    input.classList.add('error');
                    input.style.borderColor = '#e74c3c';
                } else if (input) {
                    input.classList.remove('error');
                    input.style.borderColor = '#e5e7eb';
                }
            });
            
            // Email validation
            const emailInput = contactForm.querySelector('[name="email"]');
            if (emailInput && data.email) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(data.email)) {
                    isValid = false;
                    emailInput.classList.add('error');
                    emailInput.style.borderColor = '#e74c3c';
                }
            }
            
            if (isValid) {
                // Show success message
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalHTML = submitBtn.innerHTML;
                
                submitBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="20 6 9 17 4 12"/></svg> Message Sent!';
                submitBtn.disabled = true;
                submitBtn.style.background = '#27ae60';
                
                setTimeout(function() {
                    contactForm.reset();
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.disabled = false;
                    submitBtn.style.background = '';
                    
                    // Reset all input styles
                    contactForm.querySelectorAll('input, select, textarea').forEach(function(input) {
                        input.style.borderColor = '#e5e7eb';
                    });
                }, 3000);
                
                console.log('Contact form submitted:', data);
            } else {
                // Show error message
                const submitBtn = contactForm.querySelector('button[type="submit"]');
                const originalHTML = submitBtn.innerHTML;
                
                submitBtn.innerHTML = 'Please Fill All Required Fields';
                submitBtn.style.background = '#e74c3c';
                
                setTimeout(function() {
                    submitBtn.innerHTML = originalHTML;
                    submitBtn.style.background = '';
                }, 2000);
            }
        });
        
        // Remove error class on input
        contactForm.querySelectorAll('input, select, textarea').forEach(function(input) {
            input.addEventListener('input', function() {
                this.classList.remove('error');
                this.style.borderColor = '#e5e7eb';
            });
            
            input.addEventListener('change', function() {
                this.classList.remove('error');
                this.style.borderColor = '#e5e7eb';
            });
        });
    }

    // Social Media Icon Hover Effects
    const socialIconItems = document.querySelectorAll('.social-icon-item');
    
    socialIconItems.forEach(function(item) {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });

    // Quick Contact Buttons Animation
    const quickBtns = document.querySelectorAll('.quick-btn');
    
    quickBtns.forEach(function(btn) {
        btn.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        btn.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    console.log('Contact page enhancements loaded successfully');
});
