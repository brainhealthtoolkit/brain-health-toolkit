// Tab functionality for subpages
document.addEventListener('DOMContentLoaded', function() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Only initialize tabs if they exist on the page
    if (tabButtons.length > 0 && tabContents.length > 0) {
        
        // Add click event listeners to tab buttons
        tabButtons.forEach(button => {
            button.addEventListener('click', function() {
                const targetTab = this.getAttribute('data-tab');
                
                // Remove active class from all buttons and content
                tabButtons.forEach(btn => btn.classList.remove('active'));
                tabContents.forEach(content => content.classList.remove('active'));
                
                // Add active class to clicked button and corresponding content
                this.classList.add('active');
                const targetContent = document.getElementById(targetTab);
                if (targetContent) {
                    targetContent.classList.add('active');
                }
                
                // Add subtle click effect
                this.style.transform = 'scale(0.98)';
                setTimeout(() => {
                    this.style.transform = '';
                }, 150);
            });
        });

        // Add keyboard navigation support for tabs
        tabButtons.forEach(button => {
            button.addEventListener('keydown', function(e) {
                let currentIndex = Array.from(tabButtons).indexOf(this);
                
                if (e.key === 'ArrowLeft' && currentIndex > 0) {
                    e.preventDefault();
                    tabButtons[currentIndex - 1].click();
                    tabButtons[currentIndex - 1].focus();
                } else if (e.key === 'ArrowRight' && currentIndex < tabButtons.length - 1) {
                    e.preventDefault();
                    tabButtons[currentIndex + 1].click();
                    tabButtons[currentIndex + 1].focus();
                }
            });
        });

        // Make tab buttons keyboard accessible
        tabButtons.forEach(button => {
            button.setAttribute('role', 'tab');
            button.setAttribute('tabindex', button.classList.contains('active') ? '0' : '-1');
        });

        // Set ARIA attributes for tab content
        tabContents.forEach(content => {
            content.setAttribute('role', 'tabpanel');
            content.setAttribute('aria-hidden', content.classList.contains('active') ? 'false' : 'true');
        });

        // Ensure a consistent initial state by activating the selected tab
        // Some pages may render server-cached HTML; triggering a click normalizes classes.
        const initiallyActive = Array.from(tabButtons).find(b => b.classList.contains('active'))
            || tabButtons[0];
        if (initiallyActive) {
            initiallyActive.click();
        }
    }
});
