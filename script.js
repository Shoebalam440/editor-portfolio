document.addEventListener('DOMContentLoaded', () => {

    /* ============================================
       GLOW CURSOR
       ============================================ */
    const glowCursor = document.getElementById('glow-cursor');

    document.addEventListener('mousemove', (e) => {
        requestAnimationFrame(() => {
            glowCursor.style.left = `${e.clientX}px`;
            glowCursor.style.top  = `${e.clientY}px`;
        });
    });

    /* ============================================
       HERO TILT
       ============================================ */
    const home = document.getElementById('home');

    if (home) {
        home.addEventListener('mousemove', (e) => {
            const { width, height, left, top } = home.getBoundingClientRect();
            const mouseX = e.clientX - (left + width / 2);
            const mouseY = e.clientY - (top  + height / 2);

            const rotateX = (mouseY / height) * -4;
            const rotateY = (mouseX / width)  *  4;

            const content = home.querySelector('.hero-content');
            if (content) {
                content.style.transform = `perspective(1200px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
            }
        });

        home.addEventListener('mouseleave', () => {
            const content = home.querySelector('.hero-content');
            if (content) {
                content.style.transform = `perspective(1200px) rotateX(0deg) rotateY(0deg)`;
                content.style.transition = 'transform 0.8s cubic-bezier(0.16,1,0.3,1)';
            }
        });
    }

    /* ============================================
       VIDEO HOVER PLAY / PAUSE
       ============================================ */
    function initVideoCards(container = document) {
        container.querySelectorAll('.video-card').forEach(card => {
            const video = card.querySelector('video');
            if (!video) return;
            card.addEventListener('mouseenter', () => video.play());
            card.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        });
    }
    initVideoCards();

    /* ============================================
       ACTIVE NAV LINK (Intersection Observer)
       ============================================ */
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section[id]');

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
    }, {
        root: null,
        rootMargin: '-30% 0px -30% 0px',
        threshold: 0.1
    });

    sections.forEach(s => observer.observe(s));

    navLinks.forEach(link => {
        link.addEventListener('click', function () {
            const id = this.getAttribute('href').replace('#', '');
            setActiveLink(id);
        });
    });

    /* ============================================
       MOBILE MENU TOGGLE
       ============================================ */
    const menuToggle = document.getElementById('menu-toggle');
    const navList    = document.querySelector('.nav-links');

    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => {
            navList.classList.toggle('open');
        });

        // Close when a link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => navList.classList.remove('open'));
        });
    }

    /* ============================================
       WORK SECTION — TAB SWITCHING
       ============================================ */
    const tabBtns    = document.querySelectorAll('.tab-btn');
    const tabPanels  = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = btn.dataset.tab;

            // Toggle active state on buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Show correct panel
            tabPanels.forEach(panel => panel.classList.remove('active'));
            const activePanel = document.getElementById(`tab-${target}`);
            if (activePanel) activePanel.classList.add('active');
        });
    });

    /* ============================================
       DYNAMIC VIDEO LOADER
       Add filenames to the arrays below after
       pasting files into the matching folders.
       ============================================ */

    // ─────────────────────────────────────────────
    // ANIMATION TAB  →  assets/videos/animation/
    // ─────────────────────────────────────────────
    const animationVideos = [
        '1.mp4',
        '2.mp4',
        '3.mp4',
        '4.mp4',
        '5.mp4',
        '3.3 million.mp4',
        '13.8 million.mp4',
    ];

    const animationGrid        = document.getElementById('animation-grid');
    const animationPlaceholder = document.getElementById('animation-placeholder');

    if (animationVideos.length > 0) {
        animationPlaceholder.classList.remove('show');
        animationVideos.forEach(filename => {
            const card = createVideoCard(`assets/videos/animation/${filename}`, null);
            animationGrid.appendChild(card);
        });
        initVideoCards(animationGrid);
    } else {
        animationPlaceholder.classList.add('show');
    }

    // ─────────────────────────────────────────────
    // MOTION GRAPHICS TAB  →  assets/videos/motion-graphics/
    // ─────────────────────────────────────────────
    const motionGraphicsVideos = [
        'FIVEMINOR ONE.mp4',
        'logo animation.mp4',
        'Timeline 1.mp4',
        'instagram post.mp4',
        'chat .mp4',
        'crankit overlay.mp4',
    ];

    const motionGrid        = document.getElementById('motion-graphics-grid');
    const motionPlaceholder = document.getElementById('motion-graphics-placeholder');

    if (motionGraphicsVideos.length > 0) {
        motionPlaceholder.classList.remove('show');
        motionGraphicsVideos.forEach(filename => {
            const card = createVideoCard(`assets/videos/motion-graphics/${filename}`, null);
            motionGrid.appendChild(card);
        });
        initVideoCards(motionGrid);
    } else {
        motionPlaceholder.classList.add('show');
    }

    // ─────────────────────────────────────────────
    // VIDEO EDITING TAB (extra)  →  assets/videos/video-editing/
    // The 5 original viral videos are hardcoded in HTML with their
    // view counts. Add MORE videos here — they'll be appended after.
    // ─────────────────────────────────────────────
    const moreVideoEditingVideos = [
        'EP-1.mp4',
        'EP-2.mp4',
        '1.mp4',
        '9E Reel-2.mp4',
        '9E Reel-3.mp4',
        '9E CUSTOMER REVIEW.mp4',
    ];

    const extraVideoGrid = document.getElementById('more-video-editing');

    if (moreVideoEditingVideos.length > 0 && extraVideoGrid) {
        // Append into the same video-grid as the hardcoded cards
        const mainGrid = document.querySelector('#tab-video-editing .video-grid');
        moreVideoEditingVideos.forEach(filename => {
            const card = createVideoCard(`assets/videos/video-editing/${filename}`, null);
            if (mainGrid) mainGrid.appendChild(card);
        });
        initVideoCards(mainGrid);
    }

    /* ============================================
       PARTICLE CANVAS
       ============================================ */
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx    = canvas.getContext('2d');
        let particles = [];
        let W, H;

        const resize = () => {
            W = canvas.width  = window.innerWidth;
            H = canvas.height = window.innerHeight;
        };
        resize();
        window.addEventListener('resize', resize);

        class Particle {
            constructor() { this.reset(); }
            reset() {
                this.x  = Math.random() * W;
                this.y  = Math.random() * H;
                this.r  = Math.random() * 1.5 + 0.3;
                this.vx = (Math.random() - 0.5) * 0.2;
                this.vy = (Math.random() - 0.5) * 0.2;
                this.alpha = Math.random() * 0.5 + 0.1;
                this.color = Math.random() > 0.5 ? '0,194,255' : '124,58,237';
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > W || this.y < 0 || this.y > H) this.reset();
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${this.color},${this.alpha})`;
                ctx.fill();
            }
        }

        for (let i = 0; i < 80; i++) particles.push(new Particle());

        const animate = () => {
            ctx.clearRect(0, 0, W, H);
            particles.forEach(p => { p.update(); p.draw(); });
            requestAnimationFrame(animate);
        };
        animate();
    }

    /* ============================================
       SCROLL REVEAL (Intersection Observer)
       Adds .visible to elements with .fade-up
       that are not already animated
       ============================================ */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-up').forEach(el => {
        el.style.animationPlayState = 'paused';
        revealObserver.observe(el);
    });

});

/* ============================================
   HELPER — Create a video card element
   ============================================ */
function createVideoCard(src, label) {
    const card    = document.createElement('div');
    card.className = 'video-card';

    const video   = document.createElement('video');
    video.loop    = true;
    video.muted   = true;
    video.preload = "metadata";
    video.setAttribute('playsinline', '');
    video.className = 'video-preview';

    const source  = document.createElement('source');
    // Append #t=3 to avoid showing a black screen for videos starting with a black frame/fade-in
    source.src    = src.indexOf('#') > -1 ? src : `${src}#t=3`;
    source.type   = 'video/mp4';

    video.appendChild(source);
    card.appendChild(video);

    if (label) {
        const tag   = document.createElement('div');
        tag.className = 'views-tag';
        tag.textContent = label;
        card.appendChild(tag);
    }

    return card;
}
