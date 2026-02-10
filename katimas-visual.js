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

// 2. Kuching Time
// Disabled for this layout as it was part of the old Nav
/*
function updateTime() {
    const timeDisplay = document.getElementById('time');
    if(!timeDisplay) return;
    const now = new Date();
    const options = { timeZone: 'Asia/Kuala_Lumpur', hour: '2-digit', minute: '2-digit', hour12: false };
    timeDisplay.textContent = now.toLocaleTimeString('en-US', options);
}
setInterval(updateTime, 1000);
updateTime();
*/

// 3. GSAP Visual Motion System
document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    ScrollTrigger.matchMedia({
        
        // --- DESKTOP ONLY: 769px and up ---
        "(min-width: 769px)": function() {

            // --- A. VISUAL HERO REVEAL ---
            const tl = gsap.timeline();
            
            // Animate Header separately
            tl.to(".main-header", { opacity: 1, duration: 0.5 });

            tl.to(".hero-lines h1", { 
                y: 0, 
                duration: 1.2, 
                ease: "power4.out", 
                stagger: 0.15 
            }, "-=0.2")
            .to(".hero-sub p", {
                y: 0,
                duration: 1.0,
                ease: "power3.out"
            }, "-=0.8")
            .to(".hero-actions-container", {
                opacity: 1,
                y: 0,
                duration: 1.0,
                ease: "power3.out"
            }, "-=0.8");

            // Hero Image Parallax (Zoom Effect on Scroll)
            gsap.to(".hero-img", {
                scrollTrigger: {
                    trigger: ".hero-visual",
                    start: "top top",
                    end: "bottom top",
                    scrub: true
                },
                scale: 1.0, // Scale down from 1.1 to 1.0
                yPercent: 20, // Move down slightly
                ease: "none"
            });


            // --- CUSTOM TRANSITIONS ---
            // 1. Hero Card "Stack" Exit (UPDATED)
            // Fade out completely so it doesn't show behind other transparent sections
            gsap.to(".hero-round-container", {
                scrollTrigger: {
                    trigger: ".content", 
                    start: "top top",
                    end: "100vh top", 
                    scrub: true,
                },
                scale: 0.90, // More noticeable scale
                opacity: 0, // Fade to black completely
                filter: "blur(10px)", 
                ease: "none"
            });

            // 2. Services -> CSR Circle Reveal
            // Now blocked by .csr-wrapper white bg, so we don't see the hero
            /* REMOVED FROM CSR, RE-APPLIED TO STATS SECTION BELOW */
            
            // --- NEW TRANSITION: CIRCLE REVEAL FOR STATS SECTION ---
            gsap.fromTo(".stats-section", 
            { 
                clipPath: "circle(0% at 50% 50%)",
                backgroundColor: "#000" // Optional: Start dark
            },
            {
                clipPath: "circle(150% at 50% 50%)", 
                scrollTrigger: {
                    trigger: ".stats-section", // Trigger on the stats section
                    start: "top center", // Start expanding when top hits center
                    end: "top top", // Full circle when top hits top
                    scrub: 1, 
                },
                ease: "power2.inOut"
            });

            // 3. CSR -> Careers "Expand" Transition (NEW)
            // Career Image starts small/rounded and expands to full screen
            gsap.to(".careers-bg", {
                scrollTrigger: {
                    trigger: ".careers-visual",
                    start: "top bottom",
                    end: "center center",
                    scrub: 1
                },
                scale: 1,
                borderRadius: "0px",
                ease: "power2.out"
            });

            // --- 1B. WHO ARE WE REVEAL ---
            const wordReveal = document.querySelectorAll(".word-reveal");
            if(wordReveal.length > 0) {
                 gsap.from(wordReveal, {
                    scrollTrigger: {
                        trigger: ".who-we-are-section",
                        start: "top 75%",
                    },
                    y: 80, 
                    opacity: 0, 
                    duration: 1.5, 
                    ease: "power4.out", 
                    stagger: 0.15 
                });
            }

            gsap.from(".section-desc", {
                scrollTrigger: {
                    trigger: ".who-we-are-section",
                    start: "top 70%",
                },
                y: 30,
                opacity: 0,
                duration: 1,
                delay: 0.5,
                ease: "power3.out"
            });


            // --- B. MISSION PILLARS (Pinned Service Menu) ---
            // Animate Header (Mission Text)
            gsap.from(".mission-text", {
                scrollTrigger: {
                    trigger: ".pinned-services-section",
                    start: "top 70%"
                },
                y: 20, opacity: 0, duration: 1, ease: "power3.out"
            });

            // Active Link Highlighting logic
            const serviceBlocks = document.querySelectorAll('.service-block');
            serviceBlocks.forEach((block, i) => {
                ScrollTrigger.create({
                    trigger: block,
                    start: "top center", // When top of block hits center of screen
                    end: "bottom center",
                    onEnter: () => updateActiveService(i),
                    onEnterBack: () => updateActiveService(i)
                });
            });

            function updateActiveService(index) {
                const links = document.querySelectorAll('.service-link');
                links.forEach(link => link.classList.remove('active'));
                if(links[index]) links[index].classList.add('active');
            }

            // Parallax for Service Images inside their blocks
            serviceBlocks.forEach((block) => {
                const img = block.querySelector('img');
                gsap.to(img, {
                    scrollTrigger: {
                        trigger: block,
                        start: "top bottom",
                        end: "bottom top",
                        scrub: true
                    },
                    y: 50, // Slight parallax movement
                    ease: "none"
                });
            });



            // --- C. HORIZONTAL SCROLL (The Heavy Visual) ---
            // Dynamic width calculation to prevent "Black Panel" empty space
            const track = document.querySelector(".horizontal-container");
            
            // Function to calculate how far to move left
            // Moves exactly enough so the right edge of track hits right edge of screen
            const getScrollAmount = () => -(track.scrollWidth - window.innerWidth);
            
            gsap.to(track, {
                x: getScrollAmount, // Use x instead of xPercent for precision
                scrollTrigger: {
                    trigger: ".csr-visual-track",
                    pin: true,
                    start: "top top",
                    end: "+=3000", /* Keep scroll length consistent/long for feeling */
                    scrub: 1,
                    invalidateOnRefresh: true 
                },
                ease: "none"
            });


            // --- D. CAREERS REVEAL ---
            // Text reveals over the image
            const careerText = document.querySelector(".careers-content h2");
            gsap.from(careerText, {
                scrollTrigger: {
                    trigger: ".careers-visual",
                    start: "top 60%"
                },
                y: 50, opacity: 0, duration: 1, ease: "power2.out"
            });
            
            
            // --- E. MAGNETIC BUTTONS (Desktop Only) ---
            const magnets = document.querySelectorAll('.magnetic');
            magnets.forEach((magnet) => {
                magnet.addEventListener('mousemove', (e) => {
                    const bound = magnet.getBoundingClientRect();
                    const x = e.clientX - (bound.left + bound.width / 2);
                    const y = e.clientY - (bound.top + bound.height / 2);
                    gsap.to(magnet, { x: x * 0.3, y: y * 0.3, duration: 0.3 });
                });
                magnet.addEventListener('mouseleave', () => {
                    gsap.to(magnet, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1, 0.4)" });
                });
            });

        },

        // --- MOBILE ONLY: 768px and down ---
        "(max-width: 768px)": function() {
            // JS Mobile logic disabled for stability. 
            // We are handling mobile layout purely via CSS for 1000% assurance.
        },

        "all": function() {
            // General setup
            gsap.to(".main-header", { opacity: 1, duration: 0.5 });
            gsap.set(".hero-actions-container", { opacity: 1, y: 0 }); // Ensure visible
        }

    });
    
    // --- F. STATS COUNTER ANIMATION ---
    const counters = document.querySelectorAll('.count-up');
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        
        // Create an object to tween
        let obj = { val: 0 };
        
        gsap.to(obj, {
            val: target,
            duration: 2,
            ease: "power2.out",
            scrollTrigger: {
                trigger: counter,
                start: "top 85%", // Start when number comes into view
                toggleActions: "play none none reverse" // Replay on scroll back up? Or just "play none none none" for once
            },
            onUpdate: function() {
                counter.innerText = Math.round(obj.val);
            }
        });
    });

    // Footer Parallax (Footer is fixed z-index -1, so we just need body margin)
    // Handled in CSS by .spacer-footer
});