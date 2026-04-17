/**
 * flair Visual Effects Engine v2
 * Canvas particles, scroll progress, custom cursor, 3D tilts, reveals, counters
 */
(function () {
    'use strict';
    const doc = document, win = window;

    /* ===== Canvas Particle Network (Hero) ===== */
    (function initParticles() {
        const canvas = doc.createElement('canvas');
        canvas.id = 'flair-particles';
        const hero = doc.querySelector('.flair-hero');
        if (!hero) return;
        hero.insertBefore(canvas, hero.firstChild);

        const ctx = canvas.getContext('2d');
        let w, h, particles = [], mouse = { x: null, y: null };
        const PARTICLE_COUNT = 60;
        const CONNECTION_DIST = 150;

        function resize() {
            w = canvas.width = hero.offsetWidth;
            h = canvas.height = hero.offsetHeight;
        }
        resize();
        win.addEventListener('resize', resize);

        class Particle {
            constructor() {
                this.x = Math.random() * w;
                this.y = Math.random() * h;
                this.vx = (Math.random() - 0.5) * 0.6;
                this.vy = (Math.random() - 0.5) * 0.6;
                this.size = Math.random() * 2 + 1;
            }
            update() {
                this.x += this.vx;
                this.y += this.vy;
                if (this.x < 0 || this.x > w) this.vx *= -1;
                if (this.y < 0 || this.y > h) this.vy *= -1;
                if (mouse.x != null) {
                    const dx = mouse.x - this.x, dy = mouse.y - this.y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if (dist < 200) {
                        this.x -= dx * 0.008;
                        this.y -= dy * 0.008;
                    }
                }
            }
            draw() {
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = 'rgba(255,255,255,0.4)';
                ctx.fill();
            }
        }

        for (let i = 0; i < PARTICLE_COUNT; i++) particles.push(new Particle());

        hero.addEventListener('mousemove', e => {
            const rect = hero.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
        });
        hero.addEventListener('mouseleave', () => { mouse.x = mouse.y = null; });

        function animate() {
            ctx.clearRect(0, 0, w, h);
            particles.forEach(p => { p.update(); p.draw(); });
            for (let i = 0; i < particles.length; i++) {
                for (let j = i + 1; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const dist = Math.sqrt(dx*dx + dy*dy);
                    if (dist < CONNECTION_DIST) {
                        ctx.beginPath();
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.strokeStyle = `rgba(255,45,85,${0.15 * (1 - dist/CONNECTION_DIST)})`;
                        ctx.lineWidth = 0.8;
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animate);
        }
        animate();
    })();

    /* ===== Scroll Progress Bar ===== */
    (function initProgress() {
        const bar = doc.createElement('div');
        bar.className = 'flair-scroll-progress';
        doc.body.appendChild(bar);
        win.addEventListener('scroll', () => {
            const scrollTop = win.pageYOffset;
            const docHeight = doc.documentElement.scrollHeight - win.innerHeight;
            const progress = (scrollTop / docHeight) * 100;
            bar.style.width = progress + '%';
        }, { passive: true });
    })();

    /* ===== Custom Cursor Glow ===== */
    (function initCursor() {
        if (win.matchMedia('(pointer: coarse)').matches) return;
        const cursor = doc.createElement('div');
        cursor.className = 'flair-cursor';
        doc.body.appendChild(cursor);
        let mx = 0, my = 0, cx = 0, cy = 0;
        doc.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
        doc.addEventListener('mousedown', () => cursor.classList.add('is-clicking'));
        doc.addEventListener('mouseup', () => cursor.classList.remove('is-clicking'));
        function loop() {
            cx += (mx - cx) * 0.15;
            cy += (my - cy) * 0.15;
            cursor.style.transform = `translate(${cx}px, ${cy}px)`;
            requestAnimationFrame(loop);
        }
        loop();
    })();

    /* ===== Intersection Observer for scroll reveals ===== */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                const counters = entry.target.querySelectorAll('[data-count]');
                counters.forEach(c => animateCounter(c));
                revealObserver.unobserve(entry.target);
            }
        });
    }, { root: null, threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    doc.querySelectorAll('.flair-reveal').forEach(el => revealObserver.observe(el));

    /* ===== Text scramble ===== */
    function scrambleText(el, finalText, duration = 1200) {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
        const len = finalText.length;
        let start = performance.now();
        function update(now) {
            const progress = Math.min((now - start) / duration, 1);
            let out = '';
            for (let i = 0; i < len; i++) {
                if (finalText[i] === ' ') { out += ' '; continue; }
                const charProgress = progress * len;
                out += (i < charProgress) ? finalText[i] : chars[Math.floor(Math.random() * chars.length)];
            }
            el.textContent = out;
            if (progress < 1) requestAnimationFrame(update);
            else el.textContent = finalText;
        }
        requestAnimationFrame(update);
    }
    const heroTitle = doc.querySelector('.flair-hero-scramble');
    if (heroTitle) {
        const finalText = heroTitle.dataset.text || heroTitle.textContent;
        heroTitle.textContent = '';
        setTimeout(() => scrambleText(heroTitle, finalText, 1500), 400);
    }

    /* ===== Counter animation ===== */
    function animateCounter(el) {
        const target = parseInt(el.dataset.count, 10);
        const suffix = el.dataset.suffix || '';
        const duration = parseInt(el.dataset.duration, 10) || 2000;
        const start = performance.now();
        function tick(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 4);
            el.textContent = Math.floor(eased * target) + suffix;
            if (progress < 1) requestAnimationFrame(tick);
            else el.textContent = target + suffix;
        }
        requestAnimationFrame(tick);
    }

    /* ===== 3D Tilt + Shine on cards ===== */
    doc.querySelectorAll('.flair-tilt').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left, y = e.clientY - rect.top;
            const cx = rect.width / 2, cy = rect.height / 2;
            const rx = (y - cy) / cy * -10;
            const ry = (x - cx) / cx * 10;
            card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px) scale(1.02)`;
            card.style.setProperty('--mouse-x', ((x / rect.width) * 100) + '%');
            card.style.setProperty('--mouse-y', ((y / rect.height) * 100) + '%');
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    /* ===== Spotlight on dark sections ===== */
    doc.querySelectorAll('.flair-spotlight-section').forEach(section => {
        const spotlight = doc.createElement('div');
        spotlight.className = 'flair-spotlight';
        section.appendChild(spotlight);
        section.addEventListener('mousemove', e => {
            const rect = section.getBoundingClientRect();
            spotlight.style.left = (e.clientX - rect.left) + 'px';
            spotlight.style.top = (e.clientY - rect.top) + 'px';
            spotlight.style.opacity = '1';
        });
        section.addEventListener('mouseleave', () => { spotlight.style.opacity = '0'; });
    });

    /* ===== Sticky header ===== */
    const header = doc.querySelector('.flair-header');
    let lastScroll = 0;
    if (header) {
        win.addEventListener('scroll', () => {
            const y = win.pageYOffset;
            header.classList.toggle('is-scrolled', y > 60);
            lastScroll = y;
        }, { passive: true });
    }

    /* ===== Magnetic buttons ===== */
    doc.querySelectorAll('.flair-magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.35}px, ${y * 0.35}px)`;
        });
        btn.addEventListener('mouseleave', () => { btn.style.transform = 'translate(0,0)'; });
    });

    /* ===== Mobile menu toggle ===== */
    const menuToggle = doc.querySelector('.flair-menu-toggle');
    const mobileNav = doc.querySelector('.flair-mobile-nav');
    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-open');
            mobileNav.classList.toggle('is-open');
            doc.body.classList.toggle('menu-open');
        });
    }

    /* ===== Smooth scroll ===== */
    doc.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const target = doc.querySelector(id);
            if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        });
    });

})();
