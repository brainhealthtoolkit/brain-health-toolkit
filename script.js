// Mobile navigation toggle
document.addEventListener('DOMContentLoaded', function() {
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            navMenu.classList.toggle('active');
            navToggle.classList.toggle('active');
            
            // Animate hamburger icon
            const spans = navToggle.querySelectorAll('span');
            if (navToggle.classList.contains('active')) {
                spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
                spans[1].style.opacity = '0';
                spans[2].style.transform = 'rotate(-45deg) translate(7px, -6px)';
            } else {
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    }
    
    // Smooth scrolling for navigation links
    const navLinks = document.querySelectorAll('.nav-menu a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Close mobile menu if open
                if (navMenu.classList.contains('active')) {
                    navMenu.classList.remove('active');
                    navToggle.classList.remove('active');
                    const spans = navToggle.querySelectorAll('span');
                    spans[0].style.transform = 'none';
                    spans[1].style.opacity = '1';
                    spans[2].style.transform = 'none';
                }
            }
        });
    });
    
    // Add scroll effect to header
    window.addEventListener('scroll', function() {
        const header = document.querySelector('.header');
        if (window.scrollY > 100) {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
            header.style.boxShadow = 'none';
        }
    });
    
    // Intersection Observer for animations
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
    
    // Observe elements for animation
    const animateElements = document.querySelectorAll('.brain-health-card, .video-card, .resource-item, .glossary-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
    
    // Add click handlers for brain health cards
    const brainHealthCards = document.querySelectorAll('.brain-health-card');
    brainHealthCards.forEach(card => {
        card.addEventListener('click', function() {
            // Get the data factor for navigation
            const factor = this.getAttribute('data-factor');
            console.log('Clicked on brain health factor:', factor);
            
            // Add clicked effect
            this.style.transform = 'translateY(-8px) scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Navigate to subpage
            if (factor === 'move-body') {
                window.location.href = 'move-your-body.html';
            } else if (factor === 'stop-smoking-alcohol') {
                window.location.href = 'stop-smoking-alcohol.html';
            } else if (factor === 'mentally-active') {
                window.location.href = 'keep-mentally-active.html';
            } else if (factor === 'hearing-vision') {
                window.location.href = 'hearing-and-vision.html';
            } else if (factor === 'manage-conditions') {
                window.location.href = 'manage-conditions.html';
            } else if (factor === 'sleep-well') {
                window.location.href = 'sleep-well.html';
            } else if (factor === 'protect-head') {
                window.location.href = 'protect-your-head.html';
            } else if (factor === 'eat-brain') {
                window.location.href = 'eat-for-your-brain.html';
            } else if (factor === 'stay-connected') {
                window.location.href = 'stay-connected.html';
            } else {
                // Other subpages coming soon
                console.log('Subpage for', factor, 'coming soon!');
            }
        });
    });
    
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Press 'h' to go to top
        if (e.key === 'h' || e.key === 'H') {
            if (!e.target.matches('input, textarea, [contenteditable]')) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        }
        
        // Press 'r' to go to risk factors
        if (e.key === 'r' || e.key === 'R') {
            if (!e.target.matches('input, textarea, [contenteditable]')) {
                e.preventDefault();
                const riskSection = document.querySelector('#risk-factors');
                if (riskSection) {
                    const headerHeight = document.querySelector('.header').offsetHeight;
                    const targetPosition = riskSection.offsetTop - headerHeight;
                    window.scrollTo({ top: targetPosition, behavior: 'smooth' });
                }
            }
        }
    });
    
    // Add focus management for accessibility
    const focusableElements = 'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select';
    const modal = document.querySelector('.modal'); // If you add modals later
    
    // Trap focus within modal if it exists
    if (modal) {
        modal.addEventListener('keydown', function(e) {
            if (e.key === 'Tab') {
                const focusableContent = modal.querySelectorAll(focusableElements);
                const firstFocusableElement = focusableContent[0];
                const lastFocusableElement = focusableContent[focusableContent.length - 1];
                
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusableElement) {
                        lastFocusableElement.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusableElement) {
                        firstFocusableElement.focus();
                        e.preventDefault();
                    }
                }
            }
            
            if (e.key === 'Escape') {
                modal.classList.remove('active');
            }
        });
    }
    
    // Add loading state management
    window.addEventListener('load', function() {
        document.body.classList.add('loaded');
        
        // Optional: Remove loading spinner if you add one
        const loader = document.querySelector('.loader');
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 300);
        }
    });
    
    // Add error handling for external links
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Add analytics tracking here if needed
            console.log('External link clicked:', this.href);
        });
        
        // Add target="_blank" and security attributes
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
    });
    
    // Add print functionality
    const printButton = document.querySelector('.print-btn');
    if (printButton) {
        printButton.addEventListener('click', function() {
            window.print();
        });
    }
    
    // Add share functionality if Web Share API is supported
    const shareButtons = document.querySelectorAll('.share-btn');
    shareButtons.forEach(button => {
        button.addEventListener('click', async function() {
            if (navigator.share) {
                try {
                    await navigator.share({
                        title: 'Derby and Derbyshire Brain Health Toolkit',
                        text: 'Learn about brain health and reducing dementia risk',
                        url: window.location.href
                    });
                } catch (err) {
                    console.log('Error sharing:', err);
                }
            } else {
                // Fallback: copy URL to clipboard
                try {
                    await navigator.clipboard.writeText(window.location.href);
                    // Show success message
                    const message = document.createElement('div');
                    message.textContent = 'Link copied to clipboard!';
                    message.className = 'share-message';
                    document.body.appendChild(message);
                    setTimeout(() => {
                        message.remove();
                    }, 3000);
                } catch (err) {
                    console.log('Error copying to clipboard:', err);
                }
            }
        });
    });

    // Floating scroll progress pill (enabled site-wide)
    if (!document.querySelector('.scroll-pill')) {
        const pill = document.createElement('button');
        pill.className = 'scroll-pill';
        pill.type = 'button';
        pill.setAttribute('aria-label', 'Scroll progress. Activate to scroll to top.');
        pill.innerHTML = '<span class="progress-percent">0%</span><span class="progress-track"><span class="progress-bar"></span></span>';
        document.body.appendChild(pill);

        const percentEl = pill.querySelector('.progress-percent');
        const barEl = pill.querySelector('.progress-bar');

        const updateScrollProgress = () => {
            const doc = document.documentElement;
            const scrollTop = window.scrollY || doc.scrollTop;
            const max = (doc.scrollHeight - window.innerHeight);
            const pct = max > 0 ? Math.min(100, Math.max(0, Math.round((scrollTop / max) * 100))) : 0;
            if (percentEl) percentEl.textContent = pct + '%';
            if (barEl) barEl.style.width = pct + '%';
            pill.style.opacity = scrollTop > 120 ? '1' : '0';
        };

        window.addEventListener('scroll', updateScrollProgress, { passive: true });
        window.addEventListener('resize', updateScrollProgress);
        updateScrollProgress();

        pill.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
});

// Add CSS for mobile navigation
const style = document.createElement('style');
style.textContent = `
    @media (max-width: 768px) {
        .nav-menu {
            position: fixed;
            left: -100%;
            top: 70px;
            flex-direction: column;
            background-color: white;
            width: 100%;
            text-align: center;
            transition: 0.3s;
            box-shadow: 0 10px 27px rgba(0, 0, 0, 0.05);
            z-index: 999;
            padding: 2rem 0;
        }
        
        .nav-menu.active {
            left: 0;
        }
        
        .nav-menu li {
            margin: 1rem 0;
        }
        
        .risk-factor-card.expanded .card-actions {
            transition: max-height 0.3s ease;
        }
        
        .share-message {
            position: fixed;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            background-color: #2c5aa0;
            color: white;
            padding: 1rem 2rem;
            border-radius: 25px;
            z-index: 1000;
            animation: slideUp 0.3s ease;
        }
        
        @keyframes slideUp {
            from {
                opacity: 0;
                transform: translateX(-50%) translateY(100%);
            }
            to {
                opacity: 1;
                transform: translateX(-50%) translateY(0);
            }
        }
    }
`;
