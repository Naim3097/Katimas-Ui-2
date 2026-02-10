// 1. Lenis Smooth Scroll
const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), 
    smooth: true,
});
function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
}
requestAnimationFrame(raf);


// 2. Clock (Kuching Time)
function updateTime() {
    const timeDisplay = document.getElementById('time');
    const now = new Date();
    const options = { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', hour12: false };
    timeDisplay.textContent = now.toLocaleTimeString('en-US', options);
}
setInterval(updateTime, 1000);
updateTime();


// 3. GSAP Motion System
document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // --- A. HERO REVEAL (1.0s Speed - Adjusted for Corp) ---
    const tl = gsap.timeline();
    
    tl.to(".nav", { opacity: 1, duration: 1 })
      .to("h1", { 
          y: 0, 
          duration: 1.0,  // Faster than Tandem (was 1.46)
          ease: "power4.out", 
          stagger: 0.15 
      }, "-=0.5")
      .to(".hero-cta-container", {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power2.out"
      }, "-=0.5");


    // --- B. PARALLAX MISSION (Depth Effect) ---
    gsap.to(".parallax-bg", {
        scrollTrigger: {
            trigger: ".mission-section",
            start: "top bottom",
            end: "bottom top",
            scrub: true
        },
        yPercent: 30, // Slower movement
        ease: "none"
    });

    // Text Fade In on Parallax
    gsap.to([".mission-content h2", ".mission-content p"], {
        scrollTrigger: {
            trigger: ".mission-section",
            start: "top 60%",
            toggleActions: "play none none reverse"
        },
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });


    // --- C. STICKY CSR CARDS (Storytelling) ---
    const csrCards = document.querySelectorAll(".csr-card");
    const progressFill = document.querySelector(".progress-fill");
    
    // Animate Progress Bar based on total scroll of section
    gsap.to(progressFill, {
        scrollTrigger: {
            trigger: ".csr-section",
            start: "top top",
            end: "bottom bottom",
            scrub: true
        },
        width: "100%"
    });

    // Highlight Cards as they pass
    csrCards.forEach((card, i) => {
        ScrollTrigger.create({
            trigger: card,
            start: "top center",
            end: "bottom center",
            onEnter: () => card.classList.add("active"),
            onLeave: () => card.classList.remove("active"),
            onEnterBack: () => card.classList.add("active"),
            onLeaveBack: () => card.classList.remove("active")
        });
    });


    // --- D. VALUES FADE TRIGGER ---
    const values = document.querySelectorAll(".value-item");
    values.forEach(val => {
        gsap.to(val, {
            scrollTrigger: {
                trigger: val,
                start: "top 70%",
                end: "bottom 30%",
                toggleClass: "active",
                markers: false
            }
        });
    });


    // --- E. MAGNETIC BUTTONS (Micro-Interaction) ---
    const magnets = document.querySelectorAll('.magnetic, .magnetic-icon');
    
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', (e) => {
            const bound = magnet.getBoundingClientRect();
            const x = e.clientX - (bound.left + bound.width / 2);
            const y = e.clientY - (bound.top + bound.height / 2);
            
            gsap.to(magnet, {
                x: x * 0.3, // Strength
                y: y * 0.3,
                duration: 0.3,
                ease: "power2.out"
            });
        });

        magnet.addEventListener('mouseleave', () => {
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 0.8, // Snap Time
                ease: "elastic.out(1, 0.4)" // Bouncier than Tandem for friendly feel
            });
        });
    });
});