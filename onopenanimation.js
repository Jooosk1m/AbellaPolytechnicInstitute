function onLoadingDone(){
        const t1 = gsap.timeline({
            delay: 0.3,
            defaults: {
                ease: "hop",
            },
        });

        t1.to(
        [".m-ul li a", ".school-name h6"],
        {
            y: "0%",
            duration: 1,
            stagger: 0.15,
        },
        "<"
        );

        t1.call(() => {
            const clipped = document.querySelectorAll(".m-ul li");
            clipped.forEach(el => {
                el.style.clipPath = "none";
                el.style.willChange = "auto";
            });
        });

    }

    document.addEventListener('DOMContentLoaded', function() {

      onLoadingDone();
      // Animate cards on scroll
    });