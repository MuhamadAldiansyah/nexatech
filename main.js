// Navbar scroll effect
window.addEventListener('scroll', () => {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile menu toggle logic
const menuToggle = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');

if (menuToggle) {
    const menuIcon = menuToggle.querySelector('i');
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Toggle icon between menu and x
        const isOpen = navLinks.classList.contains('active');
        if (menuIcon) {
            menuIcon.setAttribute('data-lucide', isOpen ? 'x' : 'menu');
            lucide.createIcons();
        }
    });
}

// Close mobile menu when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks && navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
            const menuIcon = menuToggle ? menuToggle.querySelector('i') : null;
            if (menuIcon) {
                menuIcon.setAttribute('data-lucide', 'menu');
                lucide.createIcons();
            }
        }
    });
});

// Reveal-on-scroll animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('active');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal').forEach(el => {
    observer.observe(el);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#') {
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        }
    });
});

// Hero Image Parallax (Simple)
window.addEventListener('mousemove', (e) => {
    const heroImg = document.getElementById('hero-img');
    if (heroImg) {
        const x = (window.innerWidth - e.pageX * 2) / 100;
        const y = (window.innerHeight - e.pageY * 2) / 100;
        heroImg.style.transform = `translate(${x}px, ${y}px)`;
    }
});

// Portfolio Slider Logic
const portfolioSlider = document.getElementById('portfolioSlider');
const prevBtn = document.getElementById('prevPortfolio');
const nextBtn = document.getElementById('nextPortfolio');

if (portfolioSlider && prevBtn && nextBtn) {
    const scrollAmount = () => {
        const card = portfolioSlider.querySelector('.portfolio-card');
        return card ? card.offsetWidth + 32 : 300; // card width + gap
    };

    nextBtn.addEventListener('click', () => {
        portfolioSlider.scrollBy({
            left: scrollAmount(),
            behavior: 'smooth'
        });
    });

    prevBtn.addEventListener('click', () => {
        portfolioSlider.scrollBy({
            left: -scrollAmount(),
            behavior: 'smooth'
        });
    });

    // Optional: Hide buttons if at start/end
    portfolioSlider.addEventListener('scroll', () => {
        const isAtStart = portfolioSlider.scrollLeft <= 0;
        const isAtEnd = portfolioSlider.scrollLeft + portfolioSlider.offsetWidth >= portfolioSlider.scrollWidth - 10;
        
        prevBtn.style.opacity = isAtStart ? '0.3' : '1';
        prevBtn.style.pointerEvents = isAtStart ? 'none' : 'auto';
        
        nextBtn.style.opacity = isAtEnd ? '0.3' : '1';
        nextBtn.style.pointerEvents = isAtEnd ? 'none' : 'auto';
    });
}
