// Testimonials Carousel
document.addEventListener('DOMContentLoaded', function() {
    const testimonials = document.querySelectorAll('.testimonial-item');
    const prevBtn = document.querySelector('.carousel-controls .prev');
    const nextBtn = document.querySelector('.carousel-controls .next');
    let currentIndex = 0;

    // Make sure first testimonial is visible
    testimonials[0].classList.add('active');

    console.log('Testimonials found:', testimonials.length);
    console.log('Navigation buttons found:', prevBtn, nextBtn);

    // Function to show testimonial at index
    function showTestimonial(index) {
        console.log('Showing testimonial at index:', index);
        
        // Hide all testimonials
        testimonials.forEach(item => {
            item.classList.remove('active');
        });
        
        // Show the testimonial at the current index
        testimonials[index].classList.add('active');
    }

    // Next button click
    nextBtn.addEventListener('click', function() {
        console.log('Next button clicked');
        currentIndex++;
        if (currentIndex >= testimonials.length) {
            currentIndex = 0;
        }
        showTestimonial(currentIndex);
    });

    // Previous button click
    prevBtn.addEventListener('click', function() {
        console.log('Previous button clicked');
        currentIndex--;
        if (currentIndex < 0) {
            currentIndex = testimonials.length - 1;
        }
        showTestimonial(currentIndex);
    });

    // Auto rotate testimonials every 5 seconds
    const autoRotate = setInterval(function() {
        currentIndex++;
        if (currentIndex >= testimonials.length) {
            currentIndex = 0;
        }
        showTestimonial(currentIndex);
    }, 5000);
    
    // Mobile Menu Functionality
    const menuToggle = document.querySelector('.menu-toggle');
    const offcanvasMenu = document.querySelector('.offcanvas-menu');
    const menuOverlay = document.querySelector('.menu-overlay');
    const closeMenu = document.querySelector('.close-menu');
    const body = document.body;
    
    function toggleMenu() {
        menuToggle.classList.toggle('active');
        offcanvasMenu.classList.toggle('active');
        menuOverlay.classList.toggle('active');
        body.classList.toggle('menu-open');
    }
    
    if (menuToggle && offcanvasMenu && menuOverlay && closeMenu) {
        menuToggle.addEventListener('click', toggleMenu);
        closeMenu.addEventListener('click', toggleMenu);
        menuOverlay.addEventListener('click', toggleMenu);
        
        // Close menu when clicking on a menu item (for mobile)
        const mobileNavLinks = document.querySelectorAll('.mobile-nav a');
        mobileNavLinks.forEach(link => {
            link.addEventListener('click', function() {
                toggleMenu();
            });
        });
    }
    
    // Close mobile menu on window resize if screen becomes larger
    window.addEventListener('resize', function() {
        if (window.innerWidth > 992 && offcanvasMenu && offcanvasMenu.classList.contains('active')) {
            menuToggle.classList.remove('active');
            offcanvasMenu.classList.remove('active');
            menuOverlay.classList.remove('active');
            body.classList.remove('menu-open');
        }
    });
    
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Form submission
    const contactForm = document.querySelector('.contact-form form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add your form submission logic here
            alert('Thank you for your message! We will get back to you soon.');
            this.reset();
        });
    }
    
    // Newsletter form
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Add your newsletter subscription logic here
            alert('Thank you for subscribing to our newsletter!');
            this.reset();
        });
    }
    
    // Add scroll-based animations
    const animateOnScroll = () => {
        const elements = document.querySelectorAll('.feature-item, .pricing-card, .about-image, .about-text');
        
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementBottom = element.getBoundingClientRect().bottom;
            
            if (elementTop < window.innerHeight && elementBottom > 0) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };

    // Initialize scroll animations
    const animatedElements = document.querySelectorAll('.feature-item, .pricing-card, .about-image, .about-text');
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'all 0.6s ease';
    });
    
    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll(); // Initial check
}); 