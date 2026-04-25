document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Init Lenis Smooth Scroll ---
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
        direction: 'vertical', 
        gestureDirection: 'vertical',
        smooth: true,
        mouseMultiplier: 1,
        smoothTouch: false,
        touchMultiplier: 2,
    });

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Integrate Lenis with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time)=>{
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);


    // --- 2. Loader Animation ---
    const tlLoader = gsap.timeline({
        onComplete: () => {
            document.querySelector('.loader').style.display = 'none';
        }
    });

    tlLoader.to('.loader-text', {
        opacity: 1,
        y: -20,
        duration: 1,
        ease: "power3.out"
    })
    .to('.loader-text', {
        opacity: 0,
        y: -40,
        duration: 0.8,
        delay: 0.5,
        ease: "power2.in"
    })
    .to('.loader', {
        height: 0,
        duration: 1.2,
        ease: "expo.inOut"
    }, "-=0.2")
    .from('.hero-content > *', {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
    }, "-=0.5")
    .from('.navbar', {
        y: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8");


    // --- 3. Navbar Scroll Effect ---
    const navbar = document.getElementById('mainNav');
    lenis.on('scroll', (e) => {
        if(e.scroll > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // --- 4. Scroll Animations (GSAP) ---
    gsap.registerPlugin(ScrollTrigger);

    // About Section
    const aboutTl = gsap.timeline({
        scrollTrigger: {
            trigger: '.about-section',
            start: 'top 70%',
            end: 'bottom 20%',
            toggleActions: "play none none reverse"
        }
    });

    aboutTl.from('.img-accent-box', {
        scale: 0,
        transformOrigin: "bottom right",
        duration: 1,
        ease: "power3.out"
    })
    .from('.about-img', {
        x: -50,
        opacity: 0,
        duration: 1,
        ease: "power3.out"
    }, "-=0.8")
    .from('.about-text > *', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: "power2.out"
    }, "-=0.8");


    // Menu Section
    gsap.utils.toArray('.menu-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: 'top 85%',
                toggleActions: "play none none reverse"
            },
            y: 30,
            opacity: 0,
            duration: 0.6,
            ease: "power2.out",
            delay: i % 3 * 0.1
        });
    });

    gsap.from('.menu-header > *', {
        scrollTrigger: {
            trigger: '.menu-section',
            start: 'top 80%',
            toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out"
    });


    // Experience Gallery Section Parallax
    gsap.utils.toArray('.exp-img-col').forEach(col => {
        const img = col.querySelector('img');
        
        gsap.to(img, {
            scrollTrigger: {
                trigger: col,
                start: "top bottom",
                end: "bottom top",
                scrub: true
            },
            yPercent: 15,
            ease: "none"
        });
        // Important: object-fit cover in CSS works well with scaling or panning.
        // We ensure image is slightly taller than container via CSS (scale or height) if we do parallax, 
        // but simple subtle yPercent is fine. Let's start the image offset slightly.
        gsap.set(img, { yPercent: -5, scale: 1.1 });
    });

    // Parallax background section
    gsap.set('.parallax-bg', { scale: 1.15, transformOrigin: 'center center' });
    gsap.to('.parallax-bg', {
        scrollTrigger: {
            trigger: '.parallax-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5
        },
        yPercent: 20,
        scale: 1,
        ease: "power1.inOut"
    });

    // Luxury Gallery Animation
    gsap.from('.gallery-item', {
        scrollTrigger: {
            trigger: '.luxury-gallery',
            start: 'top 70%',
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        duration: 1,
        stagger: 0.15,
        ease: "power3.out"
    });

});
