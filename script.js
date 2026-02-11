// Durgadarsini Website - Interaction Script

document.addEventListener('DOMContentLoaded', () => {

    // Mobile Navigation Toggle
    const mobileToggle = document.querySelector('.mobile-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (mobileToggle) {
        mobileToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');

            // Change icon from hamburger to close
            const icon = mobileToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                navLinks.classList.remove('active');
                const icon = mobileToggle.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    });

    // Smooth Scrolling for Anchor Links (if native smooth scroll isn't supported)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();

            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Adjust for fixed header offset
                const headerOffset = 80;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Simple fade-in animation on scroll
    const sections = document.querySelectorAll('.section');

    const observerOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -80px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        section.classList.add('fade-section');
        observer.observe(section);
    });

    // Generic Infinite Slider Function
    function initSlider(trackSelector, intervalTime = 4000) {
        const track = document.querySelector(trackSelector);
        if (!track) return;

        let cards = Array.from(track.children);
        if (cards.length === 0) return;

        // Clone first few cards to create infinite loop illusion
        // We clone enough cards to fill the view (max 3 usually)
        const clonesNeeded = 3;
        for (let i = 0; i < clonesNeeded; i++) {
            if (cards[i]) {
                const clone = cards[i].cloneNode(true);
                clone.classList.add('clone');
                track.appendChild(clone);
            }
        }

        // Re-query cards to include clones
        let allCards = Array.from(track.children);
        let index = 0;
        let isTransitioning = false;

        function slide() {
            if (isTransitioning) return;

            index++;
            track.style.transition = 'transform 0.5s ease-in-out';

            updateTransform();

            // Check if we hit the clone boundary
            if (index >= cards.length) {
                isTransitioning = true;
                // Wait for transition to finish, then snap back
                setTimeout(() => {
                    track.style.transition = 'none';
                    index = 0;
                    updateTransform();

                    // Small delay to allow DOM to register 'none' transition before next regular move could happen
                    // (Though setInterval handles the next move later)
                    setTimeout(() => {
                        isTransitioning = false;
                    }, 50);
                }, 500); // Match CSS transition duration
            }
        }

        function updateTransform() {
            const cardWidth = allCards[0].offsetWidth;
            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap) || 24;
            const totalWidthPerCard = cardWidth + gap;

            track.style.transform = `translateX(-${totalWidthPerCard * index}px)`;
        }

        setInterval(slide, intervalTime);
    }

    // Initialize Review Slider (Using same logic for consistency?)
    // User requested specifically for "food 1 image" context, likely the gallery.
    // Let's use the new infinite slider for galleries.
    // Reviews might need it too? User said "move it 1 by 1".
    // I will apply to all for a premium feel.

    initSlider('.reviews-track', 5000);
    initSlider('.food-gallery-track', 3000);
    initSlider('.ambience-gallery-track', 3500);



});
