window.addEventListener("DOMContentLoaded", () => {
    // ==================== INTERSECTION OBSERVER FOR ANIMATIONS ====================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    // Observe all sections
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });

    // ==================== INTERACTIVE LOGGING PREVIEW ====================
    let startTime;
    let timerInterval;

    const emojiBtns = document.querySelectorAll('.emoji-btn');
    const checkInForm = document.getElementById('checkInForm');
    const timerDisplay = document.getElementById('timer');

    emojiBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (!startTime) {
                startTime = performance.now();
                timerInterval = setInterval(updateTimer, 100);
            }

            emojiBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        });
    });

    function updateTimer() {
        const elapsed = ((performance.now() - startTime) / 1000).toFixed(1);
        timerDisplay.textContent = `⏱️ ${elapsed}s`;
    }

    checkInForm.addEventListener('submit', (e) => {
        e.preventDefault();

        if (timerInterval) {
            clearInterval(timerInterval);
        }

        const finalTime = ((performance.now() - startTime) / 1000).toFixed(1);
        timerDisplay.textContent = ` Completed in ${finalTime}s!`;
        timerDisplay.style.color = '#10b981';

        setTimeout(() => {
            checkInForm.reset();
            emojiBtns.forEach(b => b.classList.remove('active'));
            timerDisplay.textContent = '⏱️ 0s';
            timerDisplay.style.color = '';
            startTime = null;
        }, 3000);
    });

    // ==================== SMOOTH SCROLL ====================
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

    // ==================== PWA INSTALL PROMPT ====================
    let deferredPrompt;

    window.addEventListener('beforeinstallprompt', (e) => {
        e.preventDefault();
        deferredPrompt = e;
        console.log('PWA install prompt ready');
    });

    window.addEventListener('appinstalled', () => {
        console.log('PWA installed successfully');
        deferredPrompt = null;
    });

    // ==================== SERVICE WORKER REGISTRATION ====================
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            navigator.serviceWorker.register('./sw.js')
                .then(reg => console.log('Service Worker registered'))
                .catch(err => console.log('Service Worker registration failed'));
        });
    }

    // ==================== ANALYTICS & PERFORMANCE ====================
    // Track download clicks
    document.querySelectorAll('a[download]').forEach(link => {
        link.addEventListener('click', (e) => {
            console.log('Download initiated:', e.target.href);
            //  analytics tracking
        });
    });

});
