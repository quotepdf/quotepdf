// QuotePDF Landing Page JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('QuotePDF landing page JavaScript loaded');
    
    // Mobile navigation toggle
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
        });
    }
    
    // FAQ accordion functionality - Fixed implementation
    const faqItems = document.querySelectorAll('.faq__item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq__question');
        const answer = item.querySelector('.faq__answer');
        
        if (question && answer) {
            question.addEventListener('click', function() {
                const isOpen = answer.classList.contains('show');
                
                // Close all other FAQ items
                faqItems.forEach(otherItem => {
                    const otherAnswer = otherItem.querySelector('.faq__answer');
                    const otherQuestion = otherItem.querySelector('.faq__question');
                    if (otherItem !== item && otherAnswer && otherQuestion) {
                        otherAnswer.classList.remove('show');
                        otherQuestion.setAttribute('aria-expanded', 'false');
                    }
                });
                
                // Toggle current item
                if (isOpen) {
                    answer.classList.remove('show');
                    question.setAttribute('aria-expanded', 'false');
                } else {
                    answer.classList.add('show');
                    question.setAttribute('aria-expanded', 'true');
                }
            });
        }
    });
    
    // Demo modal functionality - Fixed implementation
    const watchDemoBtn = document.getElementById('watchDemo');
    const demoModal = document.getElementById('demoModal');
    const closeModalBtn = document.getElementById('closeModal');
    const modalBackdrop = demoModal?.querySelector('.modal__backdrop');
    
    console.log('Modal elements found:', {
        watchDemoBtn: !!watchDemoBtn,
        demoModal: !!demoModal,
        closeModalBtn: !!closeModalBtn,
        modalBackdrop: !!modalBackdrop
    });
    
    // Open modal function
    function openModal() {
        if (demoModal) {
            console.log('Opening modal');
            demoModal.classList.remove('hidden');
            // Force reflow to ensure the hidden class is removed before adding active
            demoModal.offsetHeight;
            demoModal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    // Close modal function
    function closeModal() {
        if (demoModal) {
            console.log('Closing modal');
            demoModal.classList.remove('active');
            setTimeout(() => {
                demoModal.classList.add('hidden');
            }, 250);
            document.body.style.overflow = '';
        }
    }
    
    // Open modal on button click
    if (watchDemoBtn) {
        watchDemoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Watch Demo button clicked');
            openModal();
        });
    }
    
    // Close modal on close button click
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
        });
    }
    
    // Close modal on backdrop click
    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', function(e) {
            e.preventDefault();
            closeModal();
        });
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && demoModal?.classList.contains('active')) {
            closeModal();
        }
    });
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            // Skip if it's just "#" or modal triggers
            if (href === '#' || href === '#demoModal') {
                return;
            }
            
            e.preventDefault();
            
            const targetId = href.substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                const targetPosition = targetElement.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu?.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle?.classList.remove('active');
                }
            }
        });
    });
    
    // Header scroll effect
    const header = document.querySelector('.header');
    let lastScrollTop = 0;
    
    if (header) {
        window.addEventListener('scroll', function() {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Add/remove scrolled class for styling
            if (scrollTop > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
            
            lastScrollTop = scrollTop;
        });
    }
    
    // Animate elements on scroll (Intersection Observer)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.feature, .step, .testimonial, .pricing-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
    
    // Enhanced CTA button functionality with visual feedback
    const ctaButtons = document.querySelectorAll('.btn--primary');
    
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Add visual feedback
            button.style.transform = 'scale(0.95)';
            setTimeout(() => {
                button.style.transform = '';
            }, 150);
            
            const href = this.getAttribute('href');
            const buttonText = this.textContent.trim();
            
            // Handle different CTA types
            if (!href || href === '#' || href === '#pricing') {
                e.preventDefault();
                console.log('CTA clicked:', buttonText);
                
                // Show user feedback based on button type
                if (buttonText.includes('Free Trial') || buttonText.includes('Get Started')) {
                    // Create and show notification
                    showNotification('🎉 Starting your free trial! Redirecting to signup...', 'success');
                    
                    // Simulate redirect after showing notification
                    setTimeout(() => {
                        console.log('Would redirect to:', 'https://app.quotepdf.com/signup');
                        // In a real app: window.location.href = 'https://app.quotepdf.com/signup';
                    }, 2000);
                } else {
                    showNotification('Thank you for your interest! Feature coming soon.', 'info');
                }
            }
        });
    });
    
    // Enhanced pricing card functionality
    const pricingCards = document.querySelectorAll('.pricing-card');
    pricingCards.forEach(card => {
        const planName = card.querySelector('.pricing-card__name')?.textContent;
        const ctaButton = card.querySelector('.btn');
        
        if (ctaButton) {
            ctaButton.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Add visual feedback
                card.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    card.style.transform = '';
                }, 150);
                
                console.log('Pricing plan selected:', planName);
                showNotification(`🚀 ${planName} plan selected! Starting your free trial...`, 'success');
                
                // Simulate redirect
                setTimeout(() => {
                    console.log('Would redirect to:', `https://app.quotepdf.com/signup?plan=${planName?.toLowerCase()}`);
                }, 2000);
            });
        }
    });
    
    // Notification system
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification--${type}`;
        notification.innerHTML = `
            <div class="notification__content">
                <p class="notification__message">${message}</p>
                <button class="notification__close" aria-label="Close notification">&times;</button>
            </div>
        `;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            zIndex: '3000',
            padding: '16px 20px',
            borderRadius: '8px',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
            maxWidth: '400px',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease-out',
            fontSize: '14px',
            fontWeight: '500'
        });
        
        // Set colors based on type
        const colors = {
            success: { bg: '#10B981', text: '#ffffff' },
            error: { bg: '#EF4444', text: '#ffffff' },
            info: { bg: '#3B82F6', text: '#ffffff' },
            warning: { bg: '#F59E0B', text: '#ffffff' }
        };
        
        const colorScheme = colors[type] || colors.info;
        notification.style.backgroundColor = colorScheme.bg;
        notification.style.color = colorScheme.text;
        
        // Add to DOM
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Close functionality
        const closeBtn = notification.querySelector('.notification__close');
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            });
        }
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.style.transform = 'translateX(100%)';
                setTimeout(() => notification.remove(), 300);
            }
        }, 5000);
    }
    
    // Add hover effects to testimonials
    const testimonials = document.querySelectorAll('.testimonial');
    testimonials.forEach(testimonial => {
        testimonial.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        testimonial.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Dynamic counter animation for hero stats
    function animateCounter(element, target, duration = 2000) {
        let current = 0;
        const increment = target / (duration / 16);
        
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            
            // Format the number based on the target
            let displayValue = Math.floor(current);
            if (target >= 1000) {
                displayValue = (displayValue / 1000).toFixed(1) + 'k';
            }
            
            element.textContent = displayValue + (target >= 1000 ? '' : '');
        }, 16);
    }
    
    // Animate hero stats when they come into view
    const heroStatsObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const stats = entry.target.querySelectorAll('.stat strong');
                stats.forEach(stat => {
                    const text = stat.textContent;
                    if (text.includes('2,500+')) {
                        stat.textContent = '0';
                        animateCounter(stat, 2500);
                        setTimeout(() => {
                            stat.textContent = '2,500+';
                        }, 2100);
                    } else if (text.includes('50,000+')) {
                        stat.textContent = '0';
                        animateCounter(stat, 50000);
                        setTimeout(() => {
                            stat.textContent = '50,000+';
                        }, 2100);
                    }
                });
                heroStatsObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    
    const heroStats = document.querySelector('.hero__stats');
    if (heroStats) {
        heroStatsObserver.observe(heroStats);
    }
    
    // Add subtle parallax effect to hero section (desktop only)
    const hero = document.querySelector('.hero');
    if (hero && window.innerWidth > 768) {
        window.addEventListener('scroll', function() {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.3;
            hero.style.transform = `translateY(${rate}px)`;
        });
    }
    
    // Initialize quote preview animation
    const quotePreview = document.querySelector('.quote-preview');
    if (quotePreview) {
        quotePreview.style.opacity = '0';
        quotePreview.style.transform = 'rotate(3deg) scale(0.9)';
        
        setTimeout(() => {
            quotePreview.style.transition = 'all 0.6s ease-out';
            quotePreview.style.opacity = '1';
            quotePreview.style.transform = 'rotate(3deg) scale(1)';
        }, 300);
    }
    
    console.log('QuotePDF landing page initialized successfully!');
});