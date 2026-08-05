/* ==============================
   BUZENOVA PORTFOLIO SCRIPT
================================ */


/* ==============================
   MOBILE NAVIGATION
================================ */


const menuIcon = document.querySelector(".menu-icon");
const navLinks = document.querySelector(".nav-links");


menuIcon.addEventListener("click", () => {

    navLinks.classList.toggle("active");


});



/* Close menu when a link is clicked */


document.querySelectorAll(".nav-links a")
.forEach(link => {


    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });


});








/* ==============================
   SCROLL REVEAL ANIMATION
================================ */


const revealElements = document.querySelectorAll(
    ".section-title, .skill-card, .service-card, .tool, .timeline-item, .education-card, .certificate-card, .project-card, .testimonial-card"
);



const revealOnScroll = () => {


    revealElements.forEach(element => {


        const windowHeight =
        window.innerHeight;


        const elementTop =
        element.getBoundingClientRect().top;



        const revealPoint =
        120;



        if(elementTop < windowHeight - revealPoint){


            element.classList.add("reveal");


            setTimeout(() => {

                element.classList.add("active");

            },100);


        }


    });



};



window.addEventListener(
    "scroll",
    revealOnScroll
);


revealOnScroll();








/* ==============================
   ACTIVE NAVIGATION
================================ */



const sections =
document.querySelectorAll("section");

const navItems =
document.querySelectorAll(".nav-links a");



window.addEventListener("scroll", () => {


    let current = "";


    sections.forEach(section => {


        const sectionTop =
        section.offsetTop - 150;



        if(window.scrollY >= sectionTop){

            current =
            section.getAttribute("id");

        }


    });



    navItems.forEach(link => {


        link.classList.remove("active");


        if(link.getAttribute("href")
        === `#${current}`){


            link.classList.add("active");


        }


    });



});









/* ==============================
   FOOTER YEAR
================================ */


const year =
new Date().getFullYear();



const footerText =
document.querySelector(".footer-bottom p");



if(footerText){


footerText.innerHTML =
`© ${year} BUZENOVA Technologies.
All Rights Reserved.`;


}








/* ==============================
   FORM DEMO
================================ */


const form =
document.querySelector(".contact-form form");



if(form){


form.addEventListener("submit",(e)=>{


    e.preventDefault();



    alert(
        "Thanks for reaching out to BUZENOVA. Your message has been received."
    );



    form.reset();



});

}