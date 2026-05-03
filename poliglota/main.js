document.addEventListener('DOMContentLoaded', () => {
    // 0. Intro Animation Sequence
    const introScreen = document.getElementById('intro-screen');
    const introWord = document.getElementById('intro-word');
    
    if (introScreen && introWord) {
        const words = ['Hello.', 'Bonjour.', 'こんにちは.', '你好.', 'Hola.'];
        let currentIndex = 0;

        const cycleWords = setInterval(() => {
            introWord.classList.add('exit');
            
            setTimeout(() => {
                currentIndex++;
                if (currentIndex < words.length) {
                    introWord.textContent = words[currentIndex];
                    introWord.classList.remove('exit');
                    // re-trigger entrance animation
                    introWord.style.animation = 'none';
                    introWord.offsetHeight; /* trigger reflow */
                    introWord.style.animation = null; 
                } else {
                    clearInterval(cycleWords);
                    // End intro
                    setTimeout(() => {
                        introScreen.classList.add('intro-screen-hidden');
                        document.body.classList.remove('locked-scroll');
                    }, 200);
                }
            }, 300); // Wait for exit animation to finish
            
        }, 800); // Time each word stays on screen
    }

    // 1. Intersection Observer for Scroll Animations (with blur)
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => revealObserver.observe(el));

    // 2. Navbar Scroll Effect & Parallax Hero
    const navbar = document.querySelector('.navbar');
    const hero = document.querySelector('.hero');
    
    window.addEventListener('scroll', () => {
        let scrollY = window.scrollY;
        
        // Navbar
        if (scrollY > 50) {
            navbar.style.background = 'rgba(10, 11, 14, 0.95)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.8)';
            navbar.style.padding = '1rem 2rem';
        } else {
            navbar.style.background = 'rgba(15, 17, 21, 0.6)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1.5rem 2rem';
        }
        
        // Parallax effect on hero background
        if(hero && scrollY < window.innerHeight) {
            hero.style.backgroundPosition = `center ${scrollY * 0.4}px`;
        }
    });

    // 3. Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 4. 3D Tilt Effect for Glass Panels (Exclusivity & Dynamism)
    const cards = document.querySelectorAll('.glass-panel');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x position within the element.
            const y = e.clientY - rect.top;  // y position within the element.
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -10; // Max rotation 10deg
            const rotateY = ((x - centerX) / centerX) * 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            card.style.zIndex = "10";
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)`;
            card.style.zIndex = "1";
        });
    });
});
