// Navigation functionality
        document.addEventListener('DOMContentLoaded', function() {
            const navLinks = document.querySelectorAll('.nav-link');
            const pages = document.querySelectorAll('.page');
            const gradeCards = document.querySelectorAll('.grade-card');
            const mainDepartments = document.querySelectorAll('.main-department');

            // Initialize first page
            showPage('home');

            // Navigation click events
            navLinks.forEach(link => {
                link.addEventListener('click', function(e) {
                    e.preventDefault();
                    const pageId = this.getAttribute('data-page');
                    
                    // Update active nav link
                    navLinks.forEach(nav => nav.classList.remove('active'));
                    this.classList.add('active');
                    
                    // Show selected page
                    showPage(pageId);
                });
            });

            // Grade card click events
            gradeCards.forEach(card => {
                card.addEventListener('click', function() {
                    // Toggle active class for this card
                    const isActive = this.classList.contains('active');
                    
                    // Close all cards first
                    gradeCards.forEach(c => c.classList.remove('active'));
                    
                    // Open this card if it wasn't active
                    if (!isActive) {
                        this.classList.add('active');
                    }
                });
            });

            // Main department click events
            mainDepartments.forEach(department => {
                department.addEventListener('click', function() {
                    // Toggle active class for this department
                    const isActive = this.classList.contains('active');
                    
                    // Close all departments first
                    mainDepartments.forEach(d => d.classList.remove('active'));
                    
                    // Open this department if it wasn't active
                    if (!isActive) {
                        this.classList.add('active');
                    }
                });
            });

            function showPage(pageId) {
                // Hide all pages
                pages.forEach(page => {
                    page.classList.remove('active');
                });

                // Show selected page
                const targetPage = document.getElementById(pageId);
                if (targetPage) {
                    setTimeout(() => {
                        targetPage.classList.add('active');
                        
                        // Re-trigger animations for elements with animate-in class
                        const animElements = targetPage.querySelectorAll('.animate-in');
                        animElements.forEach((el, index) => {
                            el.style.animation = 'none';
                            setTimeout(() => {
                                el.style.animation = '';
                                el.style.animationDelay = `${index * 0.1}s`;
                            }, 10);
                        });
                    }, 50);
                }
            }

            // Add animations to feature cards on home page
            const featureCards = document.querySelectorAll('.feature-card');
            featureCards.forEach((card, index) => {
                card.style.animationDelay = `${index * 0.2}s`;
            });
            
            // تأثيرات الظهور للمبادرات والجوائز
            const initiativeCards = document.querySelectorAll('.initiative-card, .award-item');
            
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        setTimeout(() => {
                            entry.target.style.opacity = 1;
                            entry.target.style.transform = 'translateY(0)';
                        }, 100);
                    }
                });
            }, { threshold: 0.1 });
            
            initiativeCards.forEach(card => {
                card.style.opacity = 0;
                card.style.transform = 'translateY(50px)';
                card.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
                observer.observe(card);
            });
        });