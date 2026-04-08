document.addEventListener("DOMContentLoaded", () => {
    // 1. Loader Logic
    const loader = document.getElementById('loader');
    
    // Simulate slight loading delay for effect
    setTimeout(() => {
        loader.classList.add('hidden');
    }, 1500);

    // 2. Scroll Reveal Animation using IntersectionObserver
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    const revealItems = document.querySelectorAll('.reveal-item');
    
    revealElements.forEach(el => observer.observe(el));
    
    // Staggered timeline items reveal
    revealItems.forEach((el, index) => {
        el.style.transitionDelay = `${index * 0.15}s`;
        observer.observe(el);
    });

    // 3. Countdown Timer Logic
    // Set wedding date: 15 August 2026, 16:00:00
    const weddingDate = new Date("Aug 15, 2026 16:00:00").getTime();

    const updateCountdown = () => {
        const now = new Date().getTime();
        const distance = weddingDate - now;

        if (distance < 0) {
            document.getElementById("countdown").innerHTML = "День настав!";
            document.getElementById("countdown").style.fontFamily = "var(--font-serif)";
            document.getElementById("countdown").style.fontSize = "2rem";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById("days").innerText = days.toString().padStart(2, '0');
        document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
        document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
        document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');
    };

    // Update the countdown every 1 second
    setInterval(updateCountdown, 1000);
    updateCountdown(); // Initial call to avoid flicker

    // 4. Form Submission Simulation (RSVP)
    const form = document.getElementById('rsvp-form');
    const formMessage = document.getElementById('form-message');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = document.getElementById('submit-btn');
        btn.innerText = 'Відправляємо...';
        btn.style.opacity = '0.7';

        // Simulate API call delay
        setTimeout(() => {
            btn.innerText = 'Відправити відповідь';
            btn.style.opacity = '1';
            
            formMessage.innerText = "Дякуємо! Вашу відповідь успішно надіслано.";
            formMessage.style.color = "var(--color-sky-dark)";
            formMessage.style.opacity = '1';
            
            form.reset();

            setTimeout(() => {
                formMessage.style.opacity = '0';
            }, 5000);
        }, 1500);
    });

    // 5. Parallax effect for header
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        const hero = document.querySelector('.hero');
        if (hero && scrolled < window.innerHeight) {
            hero.style.backgroundPositionY = -(scrolled * 0.3) + 'px';
        }
    });
});
