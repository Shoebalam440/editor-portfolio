document.addEventListener('DOMContentLoaded', () => {
    const glowCursor = document.getElementById('glow-cursor');
    const home = document.getElementById('home');

    // Mouse follow effect
    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        requestAnimationFrame(() => {
            glowCursor.style.left = `${x}px`;
            glowCursor.style.top = `${y}px`;
        });
    });

    // Tilt effect for home content
    if (home) {
        home.addEventListener('mousemove', (e) => {
            const { width, height } = home.getBoundingClientRect();
            const mouseX = e.clientX - (home.getBoundingClientRect().left + width / 2);
            const mouseY = e.clientY - (home.getBoundingClientRect().top + height / 2);

            const rotateX = (mouseY / height) * -5;
            const rotateY = (mouseX / width) * 5;

            const content = home.querySelector('.hero-content');
            if (content) {
                content.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        home.addEventListener('mouseleave', () => {
            const content = home.querySelector('.hero-content');
            if (content) {
                content.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg)`;
            }
        });
    }

    // Video hover play/pause
    const videoCards = document.querySelectorAll('.video-card');
    videoCards.forEach(card => {
        const video = card.querySelector('video');
        if (video) {
            card.addEventListener('mouseenter', () => video.play());
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        }
    });

    // Active link highlighting on scroll (Intersection Observer)
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

    const options = {
        root: null,
        rootMargin: '-30% 0px -30% 0px', // More generous margin to capture sections earlier
        threshold: 0.1 // Detect even a small intersection
    };

    const setActiveLink = (id) => {
        navLinks.forEach(link => {
            link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                setActiveLink(entry.target.getAttribute('id'));
            }
        });
    }, options);

    sections.forEach(section => observer.observe(section));

    // Manual click handling to ensure immediate line movement
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const id = this.getAttribute('href').replace('#', '');
            setActiveLink(id);
        });
    });
});
