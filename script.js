// 1. Initialize Lenis for Smooth Scroll
// NOTE: Site uses Native/Custom scroll, but we keep Lenis for that "premium" feel 
// unless strict native behavior is requested.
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

// 2. Clock Functionality
function updateTime() {
    const timeDisplay = document.getElementById('time');
    const now = new Date();
    // Chicago Time
    const options = { timeZone: 'America/Chicago', hour: '2-digit', minute: '2-digit', hour12: false };
    timeDisplay.textContent = now.toLocaleTimeString('en-US', options);
}
setInterval(updateTime, 1000);
updateTime();

// 3. GSAP Animations
document.addEventListener("DOMContentLoaded", () => {
    gsap.registerPlugin(ScrollTrigger);

    // Initial Load Animation
    // DNA: Uses 'power4.out' (found in report) and duration ~1.46s (closest match in report)
    const tl = gsap.timeline();
    tl.to(".nav", { opacity: 1, duration: 0.96, ease: "power2.in" })
      .to("h1", { y: 0, duration: 1.46, ease: "power4.out", stagger: 0.18 }, "-=0.5");

    // --- PARALLAX EFFECT ---
    // DNA: Uses 'none' ease for scrubbing
    gsap.to(".parallax-img", {
        scrollTrigger: {
            trigger: ".image-showcase",
            start: "top bottom", 
            end: "bottom top", 
            scrub: true 
        },
        yPercent: 20, 
        ease: "none"
    });

    gsap.to(".caption-mask p", {
        scrollTrigger: {
            trigger: ".image-showcase",
            start: "top 60%",
            toggleActions: "play none none reverse"
        },
        y: 0,
        opacity: 1,
        duration: 0.88, // DNA: exact timing found
        ease: "expo.out" // DNA: found in report
    });


    // --- PRINCIPLES FADE ---
    document.querySelectorAll(".principle-item").forEach((item) => {
        gsap.to(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 75%",
                end: "bottom 25%",
                toggleClass: "active",
                toggleActions: "play reverse play reverse"
            },
            duration: 0.5
        });
    });

    // --- TIMELINE / HISTORY SYNC ---
    const dates = document.querySelectorAll(".date");
    const timelineItems = document.querySelectorAll(".timeline-item");

    timelineItems.forEach((item, index) => {
        ScrollTrigger.create({
            trigger: item,
            start: "top center", // When the item hits the center
            end: "bottom center",
            onEnter: () => updateActiveDate(index),
            onEnterBack: () => updateActiveDate(index)
        });
    });

    function updateActiveDate(index) {
        dates.forEach(d => d.classList.remove("active"));
        if(dates[index]) dates[index].classList.add("active");
    }
    
    // Allow clicking dates to scroll
    dates.forEach((date, i) => {
        date.addEventListener("click", () => {
            const target = timelineItems[i];
            lenis.scrollTo(target, { offset: -200 }); // Use Lenis for smooth scroll
        });
    });

    // --- INFINITE MARQUEE ---
    // We clone the text to make it seamless
    const marqueeContent = document.querySelector(".marquee-content");
    const clone = marqueeContent.cloneNode(true);
    document.querySelector(".marquee-track").appendChild(clone);

    gsap.to(".marquee-content", {
        xPercent: -100,
        repeat: -1,
        duration: 20,
        ease: "linear"
    });

    // --- MAGNETIC BUTTONS ---
    const magnets = document.querySelectorAll('.magnetic');
    
    magnets.forEach((magnet) => {
        magnet.addEventListener('mousemove', (e) => {
            const bound = magnet.getBoundingClientRect();
            // Calculate distance from center of the button
            const x = e.clientX - (bound.left + bound.width / 2);
            const y = e.clientY - (bound.top + bound.height / 2);
            
            // Move the button towards the mouse (magnetic effect)
            // DNA: duration 0.25 (fast snappy) or 0.45 (smoother). Choosing 0.3 for magnetic field.
            gsap.to(magnet, {
                x: x * 0.4, 
                y: y * 0.4,
                duration: 0.3, 
                ease: "power2.out"
            });
        });

        magnet.addEventListener('mouseleave', () => {
            // Snap back to center
            // DNA: 'elastic.out' isn't in their list! They use 'expo.out' or 'power4.out' for snapback.
            // Switching to power4.out based on report data.
            gsap.to(magnet, {
                x: 0,
                y: 0,
                duration: 0.88,
                ease: "power4.out"
            });
        });
    });
});