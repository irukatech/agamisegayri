const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('active');
    mobileMenuBtn.classList.toggle('active');
});

document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.style.background = 'rgba(3, 7, 18, 0.95)';
    } else {
        navbar.style.background = 'rgba(3, 7, 18, 0.8)';
    }
    
    lastScroll = currentScroll;
});

const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .showcase-item, .pricing-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

const style = document.createElement('style');
style.textContent = `
    .animate-in {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
    
    .feature-card:nth-child(2) { transition-delay: 0.1s !important; }
    .feature-card:nth-child(3) { transition-delay: 0.2s !important; }
    .feature-card:nth-child(4) { transition-delay: 0.3s !important; }
    .feature-card:nth-child(5) { transition-delay: 0.4s !important; }
    .feature-card:nth-child(6) { transition-delay: 0.5s !important; }
    
    .pricing-card:nth-child(2) { transition-delay: 0.1s !important; }
    .pricing-card:nth-child(3) { transition-delay: 0.2s !important; }
`;
document.head.appendChild(style);

const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            element.textContent = Math.floor(start);
            requestAnimationFrame(updateCounter);
        } else {
            element.textContent = target;
        }
    };
    
    updateCounter();
};

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('+')) {
                    const num = parseInt(text);
                    stat.textContent = '0';
                    animateCounter(stat, num);
                    setTimeout(() => {
                        stat.textContent = num + '+';
                    }, 2000);
                } else if (text.includes('%')) {
                    stat.textContent = '99.9%';
                } else if (text.includes('/')) {
                    stat.textContent = '24/7';
                }
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

const heroStats = document.querySelector('.hero-stats');
if (heroStats) {
    statsObserver.observe(heroStats);
}

document.addEventListener('mousemove', (e) => {
    const heroGlow = document.querySelector('.hero-glow');
    if (heroGlow) {
        const x = (e.clientX / window.innerWidth - 0.5) * 50;
        const y = (e.clientY / window.innerHeight - 0.5) * 50;
        heroGlow.style.transform = `translate(calc(-50% + ${x}px), ${y}px)`;
    }
});

document.querySelectorAll('.image-placeholder').forEach(placeholder => {
    placeholder.addEventListener('mouseenter', () => {
        placeholder.style.borderColor = 'var(--primary)';
    });
    placeholder.addEventListener('mouseleave', () => {
        placeholder.style.borderColor = 'var(--border)';
    });
});

console.log('Flex LUA website loaded successfully!');
