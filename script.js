document.addEventListener('DOMContentLoaded', () => {

    /* -------------------------------------------
       1. Navigation Bar background change on scroll
       ------------------------------------------- */
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* -------------------------------------------
       2. Mobile Navigation Toggle
       ------------------------------------------- */
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    const links = document.querySelectorAll('.nav-links li');

    hamburger.addEventListener('click', () => {
        // Toggle Nav
        navLinks.classList.toggle('nav-active');
        
        // Burger Animation
        hamburger.classList.toggle('toggle');
    });

    // Close menu when a link is clicked
    links.forEach(link => {
        link.addEventListener('click', () => {
            if(navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                hamburger.classList.remove('toggle');
            }
        });
    });

    /* -------------------------------------------
       3. Intersection Observer for Scroll Animations
       ------------------------------------------- */
    // Select all elements that have the hidden-element class
    const hiddenElements = document.querySelectorAll('.hidden-element');

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of the element is visible
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Add a small delay based on the index to create a staggered effect
                // if multiple items appear at once (e.g., in a grid)
                setTimeout(() => {
                    entry.target.classList.add('visible-element');
                }, index * 100); 
                
                // Stop observing the element once it has appeared
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    hiddenElements.forEach((el) => {
        observer.observe(el);
    });

    /* -------------------------------------------
       4. Nested Tabs Logic
       ------------------------------------------- */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons and panels in this specific card context
            const parentCard = button.closest('.experience-card');
            const btns = parentCard.querySelectorAll('.tab-btn');
            const panels = parentCard.querySelectorAll('.tab-panel');
            
            btns.forEach(btn => btn.classList.remove('active'));
            panels.forEach(panel => panel.classList.remove('active'));

            // Add active class to clicked button
            button.classList.add('active');

            // Show target panel
            const targetId = button.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });
});
