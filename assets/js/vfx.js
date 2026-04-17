/**
 * flair Visual Effects Engine
 * Scroll reveals, 3D tilts, spotlight cursor, counters, parallax
 */
(function () {
    'use strict';

    const doc = document;
    const win = window;

    /* ===== Intersection Observer for scroll reveals ===== */
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');

                /* Trigger counters */
                const counters = entry.target.querySelectorAll('[data-count]');
                counters.forEach(c => animateCounter(c));

                /* Trigger text reveals */
                const textReveals = entry.target.querySelectorAll('.flair-text-reveal');
                textReveals.forEach((tr, i) => {
                    setTimeout(() => tr.classList.add('is-visible'), i * 80);
                });

                revealObserver.unobserve(entry.target);
            }
        });
    }, { root: null, threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    doc.querySelectorAll('.flair-reveal').forEach(el => revealObserver.observe(el));

    /* ===== Text scramble effect for hero headline ===== */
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
                if (i < charProgress) {
                    out += finalText[i];
                } else {
                    out += chars[Math.floor(Math.random() * chars.length)];
                }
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
        setTimeout(() => scrambleText(heroTitle, finalText, 1500), 300);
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

    /* ===== 3D Tilt effect on cards ===== */
    doc.querySelectorAll('.flair-tilt').forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rx = (y - cy) / cy * -8;
            const ry = (x - cx) / cx * 8;
            card.style.transform = `perspective(800px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
            card.style.setProperty('--mouse-x', ((x / rect.width) * 100) + '%');
            card.style.setProperty('--mouse-y', ((y / rect.height) * 100) + '%');
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    /* ===== Spotlight cursor on dark sections ===== */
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
        section.addEventListener('mouseleave', () => {
            spotlight.style.opacity = '0';
        });
    });

    /* ===== Sticky header with scroll direction ===== */
    const header = doc.querySelector('.flair-header');
    let lastScroll = 0;
    if (header) {
        win.addEventListener('scroll', () => {
            const y = win.pageYOffset;
            header.classList.toggle('is-scrolled', y > 60);
            lastScroll = y;
        }, { passive: true });
    }

    /* ===== Parallax on images ===== */
    const parallaxEls = doc.querySelectorAll('.flair-parallax');
    if (parallaxEls.length && !win.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        win.addEventListener('scroll', () => {
            const y = win.pageYOffset;
            parallaxEls.forEach(el => {
                const rect = el.getBoundingClientRect();
                const speed = parseFloat(el.dataset.speed) || 0.15;
                const offset = (rect.top + y) * speed;
                el.style.transform = `translateY(${y * speed - offset}px)`;
            });
        }, { passive: true });
    }

    /* ===== Magnetic buttons ===== */
    doc.querySelectorAll('.flair-magnetic').forEach(btn => {
        btn.addEventListener('mousemove', e => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = 'translate(0,0)';
        });
    });

    /* ===== Smooth scroll for anchor links ===== */
    doc.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', e => {
            const id = a.getAttribute('href');
            if (id === '#') return;
            const target = doc.querySelector(id);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

})();
