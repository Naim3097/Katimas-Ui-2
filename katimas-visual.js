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
            gsap.fromTo(".csr-visual-track", 
            { 
                clipPath: "circle(0% at 50% 50%)",
                backgroundColor: "#000"
            },
            {
                clipPath: "circle(150% at 50% 50%)", 
                scrollTrigger: {
                    trigger: ".csr-wrapper", // Trigger on the wrapper
                    start: "top center", // Start earlier
                    end: "top top", // Finish when it hits top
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
            
            // 2. ACCORDION SYSTEM (Links click to toggle content BELOW them)
            const links = document.querySelectorAll('.service-link');
            const originalContainer = document.querySelector('.service-content-column');
            
            // Storage for reverting (optional, but matchMedia handles a lot)
            const blockMap = new Map();

            links.forEach((link, i) => {
                const targetId = link.getAttribute('data-target');
                const targetBlock = document.querySelector(targetId);
                
                if(targetBlock) {
                    // Save original parent for cleanup if needed (though matchMedia usually requires manual cleanup for DOM)
                    blockMap.set(targetId, targetBlock);
                    
                    // Move block inside header (accordion style) or after it
                    // We'll insert AFTER the link
                    link.parentNode.insertBefore(targetBlock, link.nextSibling);
                    
                    // Style it for accordion
                    targetBlock.classList.add('service-block-mobile');
                    gsap.set(targetBlock, { height: 0, overflow: 'hidden', paddingBottom: 0, opacity: 0, display: 'block' });
                    
                    // Click Event
                    link.addEventListener('click', (e) => {
                        e.preventDefault();
                        
                        // Check if active
                        const isActive = link.classList.contains('active');
                        
                        // Close all others
                        links.forEach(l => {
                            l.classList.remove('active');
                            const otherId = l.getAttribute('data-target');
                            const otherBlock = document.querySelector(otherId);
                            if(otherBlock) {
                                gsap.to(otherBlock, { height: 0, paddingBottom: 0, opacity: 0, duration: 0.3 });
                            }
                        });


                        if(!isActive) {
                            link.classList.add('active');
                            // Open this one
                            gsap.to(targetBlock, { height: "auto", paddingBottom: "3rem", opacity: 1, duration: 0.4 });
                        }
                    });
                }
            });

            // Cleanup function when resizing back to Desktop
            return () => {
                const links = document.querySelectorAll('.service-link');
                links.forEach(link => {
                    const id = link.getAttribute('data-target');
                    const block = document.querySelector(id);
                    if(block && originalContainer) {
                        originalContainer.appendChild(block); // Move back to right column
                        // Reset Inline Styles
                        gsap.set(block, { clearProps: "all" });
                        block.classList.remove('service-block-mobile');
                    }
                    link.classList.remove('active');
                    // Clone/Replace to kill event listeners to prevent duplication? 
                    // ScrollTrigger.matchMedia kills the context, but event listeners on elements might persist if not careful.
                    // Ideally we should removeEventListener but using closure here is tricky. 
                    // Simple hack: removing 'active' classes is enough visual reset.
                });
            };
        },

        "all": function() {
            // General setup
            gsap.to(".main-header", { opacity: 1, duration: 0.5 });
            gsap.set(".hero-actions-container", { opacity: 1, y: 0 }); // Ensure visible
        }

    });
    
    // Footer Parallax (Footer is fixed z-index -1, so we just need body margin)
    // Handled in CSS by .spacer-footer
});