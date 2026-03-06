/* ============================================
   MAVANI DENTAL CLINIC - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Preloader ---
    const preloader = document.getElementById('preloader');
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.classList.add('hidden');
        }, 800);
    });
    // Fallback
    setTimeout(() => {
        preloader.classList.add('hidden');
    }, 3000);

    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    const backToTop = document.getElementById('backToTop');

    function handleScroll() {
        const scrollY = window.scrollY;
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        if (scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    }
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    // --- Back to Top ---
    backToTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- Mobile Navigation ---
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    });

    // Close nav on link click
    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('open');
            document.body.style.overflow = '';
        });
    });

    // --- Active Nav Link on Scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinkElements = document.querySelectorAll('.nav-link');

    function updateActiveNav() {
        const scrollY = window.scrollY + 150;
        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');
            if (scrollY >= top && scrollY < top + height) {
                navLinkElements.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', updateActiveNav, { passive: true });

    // --- Scroll Animations ---
    const animatedElements = document.querySelectorAll('.animate-on-scroll');

    const observerOptions = {
        root: null,
        rootMargin: '0px 0px -80px 0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Stagger animation
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    animatedElements.forEach((el, index) => {
        // Add stagger delay to grid items
        const parent = el.parentElement;
        if (parent) {
            const siblings = parent.querySelectorAll('.animate-on-scroll');
            if (siblings.length > 1) {
                const siblingIndex = Array.from(siblings).indexOf(el);
                el.dataset.delay = siblingIndex * 100;
            }
        }
        observer.observe(el);
    });

    // --- Stat Counter Animation ---
    const statNumbers = document.querySelectorAll('.stat-number');

    const statObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.dataset.count);
                animateCount(target, count);
                statObserver.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => statObserver.observe(stat));

    function animateCount(element, target) {
        let current = 0;
        const duration = 2000;
        const step = target / (duration / 16);

        function update() {
            current += step;
            if (current >= target) {
                element.textContent = target;
                return;
            }
            element.textContent = Math.floor(current);
            requestAnimationFrame(update);
        }
        requestAnimationFrame(update);
    }

    // --- Testimonial Slider ---
    const track = document.getElementById('testimonialTrack');
    const prevBtn = document.getElementById('sliderPrev');
    const nextBtn = document.getElementById('sliderNext');
    const dotsContainer = document.getElementById('sliderDots');
    const cards = track.querySelectorAll('.testimonial-card');

    let currentSlide = 0;
    let slidesPerView = 3;
    let totalSlides = 0;
    let autoSlide;

    function calculateSlides() {
        const width = window.innerWidth;
        if (width <= 640) {
            slidesPerView = 1;
        } else if (width <= 1024) {
            slidesPerView = 2;
        } else {
            slidesPerView = 3;
        }
        totalSlides = Math.max(1, cards.length - slidesPerView + 1);
        if (currentSlide >= totalSlides) currentSlide = totalSlides - 1;
        createDots();
        goToSlide(currentSlide);
    }

    function createDots() {
        dotsContainer.innerHTML = '';
        for (let i = 0; i < totalSlides; i++) {
            const dot = document.createElement('button');
            dot.classList.add('slider-dot');
            dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
            if (i === currentSlide) dot.classList.add('active');
            dot.addEventListener('click', () => goToSlide(i));
            dotsContainer.appendChild(dot);
        }
    }

    function goToSlide(index) {
        currentSlide = index;
        const gap = parseFloat(getComputedStyle(track).gap) || 24;
        const cardWidth = cards[0].offsetWidth + gap;
        track.style.transform = `translateX(-${currentSlide * cardWidth}px)`;
        const dots = dotsContainer.querySelectorAll('.slider-dot');
        dots.forEach((dot, i) => dot.classList.toggle('active', i === currentSlide));
    }

    function nextSlide() {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    }

    function prevSlideAction() {
        currentSlide = (currentSlide - 1 + totalSlides) % totalSlides;
        goToSlide(currentSlide);
    }

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetAutoSlide();
    });

    prevBtn.addEventListener('click', () => {
        prevSlideAction();
        resetAutoSlide();
    });

    function startAutoSlide() {
        autoSlide = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlide);
        startAutoSlide();
    }

    calculateSlides();
    startAutoSlide();
    window.addEventListener('resize', calculateSlides);

    // Touch/Swipe support for slider
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        const diff = touchStartX - touchEndX;
        if (Math.abs(diff) > 50) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlideAction();
            }
            resetAutoSlide();
        }
    }, { passive: true });

    // --- Appointment Form ---
    const appointmentForm = document.getElementById('appointmentForm');
    const formSuccess = document.getElementById('formSuccess');
    const resetFormBtn = document.getElementById('resetForm');

    // Set min date to today
    const dateInput = document.getElementById('appointDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    appointmentForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect form data
        const name = document.getElementById('fullName').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const email = document.getElementById('email').value.trim();
        const treatmentSelect = document.getElementById('treatment');
        const treatment = treatmentSelect.options[treatmentSelect.selectedIndex].text;
        const date = document.getElementById('appointDate').value;
        const timeSelect = document.getElementById('appointTime');
        const time = timeSelect.options[timeSelect.selectedIndex].text;
        const message = document.getElementById('message').value.trim();

        // Format date nicely
        let formattedDate = date;
        if (date) {
            const d = new Date(date);
            formattedDate = d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
        }

        // Build WhatsApp message
        let whatsappMsg = `🦷 *New Appointment Request*\n`;
        whatsappMsg += `━━━━━━━━━━━━━━━━━━\n\n`;
        whatsappMsg += `👤 *Name:* ${name}\n`;
        whatsappMsg += `📞 *Phone:* ${phone}\n`;
        if (email) whatsappMsg += `📧 *Email:* ${email}\n`;
        whatsappMsg += `🏥 *Treatment:* ${treatment}\n`;
        whatsappMsg += `📅 *Date:* ${formattedDate}\n`;
        whatsappMsg += `🕐 *Time:* ${time}\n`;
        if (message) whatsappMsg += `💬 *Message:* ${message}\n`;
        whatsappMsg += `\n━━━━━━━━━━━━━━━━━━\n`;
        whatsappMsg += `📍 Mavani Orthodontic & Multispeciality Dental Clinic`;

        const whatsappURL = `https://wa.me/916353207208?text=${encodeURIComponent(whatsappMsg)}`;

        // Animate button
        const submitBtn = document.getElementById('submitBtn');
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitBtn.disabled = true;

        // Show success then redirect to WhatsApp
        setTimeout(() => {
            appointmentForm.style.display = 'none';
            formSuccess.classList.add('show');
            submitBtn.innerHTML = '<i class="fas fa-calendar-check"></i> Book Appointment';
            submitBtn.disabled = false;

            // Open WhatsApp after brief delay
            setTimeout(() => {
                window.open(whatsappURL, '_blank');
            }, 800);
        }, 1000);
    });

    resetFormBtn.addEventListener('click', () => {
        appointmentForm.reset();
        appointmentForm.style.display = 'flex';
        formSuccess.classList.remove('show');
    });

    // --- Contact Form ---
    const contactForm = document.getElementById('contactForm');
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Collect form data
        const contactName = document.getElementById('contactName').value.trim();
        const contactEmail = document.getElementById('contactEmail').value.trim();
        const contactMessage = document.getElementById('contactMessage').value.trim();

        // Build WhatsApp message
        let whatsappMsg = `📩 *New Contact Message*\n`;
        whatsappMsg += `━━━━━━━━━━━━━━━━━━\n\n`;
        whatsappMsg += `👤 *Name:* ${contactName}\n`;
        whatsappMsg += `📧 *Email:* ${contactEmail}\n`;
        whatsappMsg += `💬 *Message:* ${contactMessage}\n`;
        whatsappMsg += `\n━━━━━━━━━━━━━━━━━━\n`;
        whatsappMsg += `📍 Mavani Orthodontic & Multispeciality Dental Clinic`;

        const whatsappURL = `https://wa.me/916353207208?text=${encodeURIComponent(whatsappMsg)}`;

        const btn = contactForm.querySelector('button[type="submit"]');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        btn.disabled = true;

        setTimeout(() => {
            btn.innerHTML = '<i class="fas fa-circle-check"></i> Opening WhatsApp...';
            btn.style.background = 'var(--success)';

            // Open WhatsApp
            setTimeout(() => {
                window.open(whatsappURL, '_blank');
                contactForm.reset();
                btn.innerHTML = originalText;
                btn.style.background = '';
                btn.disabled = false;
            }, 800);
        }, 1000);
    });

    // --- Smooth scroll for anchor links ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // --- Parallax Effect on Hero ---
    const heroBg = document.querySelector('.hero-bg-img');
    window.addEventListener('scroll', () => {
        if (window.scrollY < window.innerHeight) {
            const offset = window.scrollY * 0.3;
            heroBg.style.transform = `translateY(${offset}px) scale(1.1)`;
        }
    }, { passive: true });

    // Initial hero image scale
    heroBg.style.transform = 'scale(1.1)';

});
