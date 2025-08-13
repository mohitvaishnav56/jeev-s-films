let video = document.querySelector('#home video');

// Hero text animation
gsap.from("#hero .hero-text", {
    opacity: 0,
    y: 50,
    duration: 1.5,
    ease: "power4.out"
});

// Video zoom + play when entering
gsap.fromTo(video,
    { scale: 1.2, opacity: 0,rotate: 40 ,filter: "blur(6px)" },
    {
        scale: 1,
        opacity: 1,
        rotate: 0,
        filter: "blur(0px)",
        ease: "power4.out",
        duration:6,
        delay: 0.5,
        scrollTrigger: {
            trigger: "#home",
            scrub: 2,
            pin: true,
            onEnter: () => {
                setTimeout(() => {
                    video.currentTime = 0; // restart from beginning
                    video.play();
                }, 700);
            },
            onLeaveBack: () => {
                video.pause(); // optional: pause when scrolling back up
            }
        }
    }
);
