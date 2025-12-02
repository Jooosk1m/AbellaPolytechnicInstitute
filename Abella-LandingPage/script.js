
gsap.registerPlugin(CustomEase);
CustomEase.create("hop", "0.9, 0, 0.1, 1");

function onLoading(){
    const t1 = gsap.timeline({
        delay: 0.3,
        defaults: {
            ease: "hop",
        },
    });

    t1.to(".spinner", {
        opacity: 0,
        duration: 0.2,
        delay: 1,
    });

    t1.to(
        ".logo img",
        {
            scale: 1,
            duration: 1,
            delay: 0.5,
        },
        "<"
    );

    t1.to(".divider", {
        scaleY : "100%",
        duration: 1,
        onComplete: () =>
            gsap.to(".divider", { opacity: 0, duration: 0.4, delay: 0.3 }),
    });

    t1.to(
        ".logo img",
        {
            scale: 0,
            duration: 1,
            delay: 0.3,
        }
    );

    t1.to(".block", {
        clipPath: "polygon(0 0, 100% 0, 100% 0%, 0% 0%)",
        duration: 1,
        stagger: 0.1,
        onStart: () => 
            gsap.to(".hero", { scale: 1, duration: 2, ease: "hop"}),
    });

    t1.to(
    [".Qoute h1", ".sub-q p"],
    {
        y: "0%",
        duration: 4,
        stagger: 0.25,
    },
    "<"
    );

    t1.to(".enroll-label button", {
        scale: 1,
        duration: 3,
        stagger: 0.75,
        dalay: 1,
    }, "<");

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



    t1.to(".loader", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
            document.querySelector(".loader").remove();
            sessionStorage.setItem('loaderShown', 'true');
        }
    });

}

function onLoadingDone(){
    const t1 = gsap.timeline({
        delay: 0.3,
        defaults: {
            ease: "hop",
        },
    });

    t1.to(".spinner", {
        opacity: 0,
    });

    t1.to(".block", {
        clipPath: "polygon(0 0, 100% 0, 100% 0%, 0% 0%)",
        duration: 1,
        stagger: 0.1,
        onStart: () => 
            gsap.to(".hero", { scale: 1, duration: 2, ease: "hop"}),
    });

    t1.to(
    [".Qoute h1", ".sub-q p"],
    {
        y: "0%",
        duration: 4,
        stagger: 0.25,
    },
    "<"
    );

    t1.to(".enroll-label button", {
        scale: 1,
        duration: 3,
        stagger: 0.75,
        dalay: 1,
    }, "<");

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

document.addEventListener("DOMContentLoaded", () => {

    const loaderShown = sessionStorage.getItem("loaderShown");

    if (!loaderShown){
        onLoading();
    }else{
        onLoadingDone();
    }

    const enrollButtons = document.querySelectorAll(".enroll-button");

    enrollButtons.forEach(btn => {
        btn.addEventListener("click", () => {
            location.href = "enroll-page.html";
        });
    });

    const account = document.getElementById("account");

    account.addEventListener('click', () => {
        location.href = "loginandsignup.html"
    })


});