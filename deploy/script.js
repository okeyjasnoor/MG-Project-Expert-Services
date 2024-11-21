document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && (e.key === '+' || e.key === '-')) {
    e.preventDefault(); // Disable zoom keys
    alert('Zoom is disabled for this site.');
  }
});

function videoconAnimation() {
    var videocon = document.querySelector("#video-container");
    var playbtn = document.querySelector("#play");
    videocon.addEventListener("mouseenter", function () {
      gsap.to(playbtn, {
        scale: 1,
        opacity: 1,
      });
    });
    videocon.addEventListener("mouseleave", function () {
      gsap.to(playbtn, {
        scale: 0,
        opacity: 0,
      });
    });
    document.addEventListener("mousemove", function (dets) {
      gsap.to(playbtn, {
        left: dets.x - 70,
        top: dets.y - 80,
      });
    });
  }
  videoconAnimation();

  function loadinganimation() {
    gsap.from("#page1 h1", {
      y: 100,
      opacity: 0,
      delay: 0.5,
      duration: 0.9,
      stagger: 0.3,
    });
    gsap.from("#page1 #video-container", {
      scale: 0.9,
      opacity: 0,
      delay: 1.3,
      duration: 0.5,
    });
  }
  loadinganimation();

  // First register GSAP plugins
  gsap.registerPlugin(ScrollTrigger);

  // Initialize Locomotive Scroll with less restrictive settings
  const locoScroll = new LocomotiveScroll({
    el: document.querySelector('[data-scroll-container]'),
    smooth: true,
    multiplier: 1,
    lerp: 0.1,
    scrollFromAnywhere: true,
    smoothMobile: true,
    touchMultiplier: 2,
    class: "is-revealed",
    getDirection: true,
    smartphone: {
        smooth: true,
        multiplier: 1
    },
    tablet: {
        smooth: true,
        multiplier: 1
    }
  });

  // Rest of your scroll trigger setup
  ScrollTrigger.scrollerProxy("[data-scroll-container]", {
    scrollTop(value) {
      return arguments.length 
          ? locoScroll.scrollTo(value, {duration: 0, disableLerp: true}) 
          : locoScroll.scroll.instance.scroll.y;
    },
    getBoundingClientRect() {
      return {
        top: 0,
        left: 0,
        width: window.innerWidth,
        height: window.innerHeight
      };
    }
  });

  // Make sure to update Locomotive Scroll after ScrollTrigger updates
  locoScroll.on("scroll", ScrollTrigger.update);

  // Smooth scroll navigation
  document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetSection = document.querySelector(targetId);
      
      // Simple smooth scroll to the target section
      targetSection.scrollIntoView({
        behavior: 'smooth', // Smooth scroll
        block: 'start' // Align to the start of the section
      });
    });
  });

  // GSAP Animations
  gsap.registerPlugin(ScrollTrigger);

  // Zoom effect for About Us section
  gsap.to("#page3", {
    scrollTrigger: {
      trigger: "#page3",
      scroller: "[data-scroll-container]",
      start: "top center",
      end: "bottom center",
      scrub: true,
    },
    scale: 1.1,
    duration: 1
  });

  // Fade in effect for profile section
  gsap.from(".profile-section", {
    scrollTrigger: {
      trigger: ".profile-section",
      scroller: "[data-scroll-container]",
      start: "top 80%",
      end: "top 20%",
      scrub: 1
    },
    opacity: 0,
    y: 100,
    duration: 1
  });

  // Stagger effect for content sections
  gsap.from(".content-section", {
    scrollTrigger: {
      trigger: ".content-section",
      scroller: "[data-scroll-container]",
      start: "top 80%",
      end: "top 20%",
      scrub: 1
    },
    opacity: 0,
    y: 50,
    stagger: 0.3,
    duration: 1
  });

  // Text reveal animation
  const splitText = new SplitType(".about-container h1", { types: "chars" });
  gsap.from(splitText.chars, {
    scrollTrigger: {
      trigger: ".about-container",
      scroller: "[data-scroll-container]",
      start: "top 80%",
      end: "top 20%",
      scrub: 1
    },
    opacity: 0,
    y: 100,
    stagger: 0.02,
    duration: 1
  });

  // After everything is set up, refresh both
  ScrollTrigger.addEventListener("refresh", () => locoScroll.update());
  ScrollTrigger.refresh();

  // Wait for the DOM to be fully loaded
  document.addEventListener('DOMContentLoaded', function() {
    // Register GSAP plugins
    gsap.registerPlugin(ScrollToPlugin);

    // Add smooth scrolling to navigation links
    document.querySelectorAll('#links a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            
            if(targetId === '#contact') {
                // Use Locomotive Scroll instance to scroll to bottom
                locoScroll.scrollTo('bottom', {
                    duration: 1500,  // 1.5 seconds
                    offset: 0,
                    easing: [0.25, 0.00, 0.35, 1.00]  // Smooth easing
                });

                // Add reveal animation for contact section
                gsap.from('#contact', {
                    duration: 1,
                    opacity: 0,
                    y: 30,
                    delay: 0.5,
                    ease: "power2.out"
                });
            }
        });
    });

    const hamburger = document.querySelector('.hamburger-menu');
    const mobileMenu = document.querySelector('.mobile-menu');

    hamburger.addEventListener('click', function() {
        mobileMenu.style.display = mobileMenu.style.display === 'block' ? 'none' : 'block';
    });
  });


  emailjs.init('5A6dxj8pEeTQxY8Jz');
  document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();
  
    emailjs.sendForm('service_qomf0e3', 'template_7aqjp8j', this)
      .then(function() {
        alert('Your message has been sent successfully!');
      }, function(error) {
        alert('There was an error sending your message. Please try again.');
        console.error('Failed...', error);
      });
  });
  