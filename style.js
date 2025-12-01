gsap.registerPlugin(ScrollTrigger);

// Using Locomotive Scroll from Locomotive https://github.com/locomotivemtl/locomotive-scroll

const locoScroll = new LocomotiveScroll({
  el: document.querySelector("#main"),
  smooth: true,
});
// each time Locomotive Scroll updates, tell ScrollTrigger to update too (sync positioning)
locoScroll.on("scroll", ScrollTrigger.update);

// tell ScrollTrigger to use these proxy methods for the "#main" element since Locomotive Scroll is hijacking things
ScrollTrigger.scrollerProxy("#main", {
  scrollTop(value) {
    return arguments.length
      ? locoScroll.scrollTo(value, 0, 0)
      : locoScroll.scroll.instance.scroll.y;
  }, // we don't have to define a scrollLeft because we're only scrolling vertically.
  getBoundingClientRect() {
    return {
      top: 0,
      left: 0,
      width: window.innerWidth,
      height: window.innerHeight,
    };
  },
  // LocomotiveScroll handles things completely differently on mobile devices - it doesn't even transform the container at all! So to get the correct behavior and avoid jitters, we should pin things with position: fixed on mobile. We sense it by checking to see if there's a transform applied to the container (the LocomotiveScroll-controlled element).
  pinType: document.querySelector("#main").style.transform
    ? "transform"
    : "fixed",
});

// each time the window updates, we should refresh ScrollTrigger and then update LocomotiveScroll.
ScrollTrigger.addEventListener("refresh", () => locoScroll.update());

// after everything is set up, refresh() ScrollTrigger and update LocomotiveScroll because padding may have been added for pinning, etc.
ScrollTrigger.refresh();
















gsap.from("#nav a", {
  y: -100,
  stagger: 0.1,
});
gsap.from("#nav h4", {
  y: -150,
});
gsap.from("#div h3", {
  x: -200,
  opacity: 0,
  duration: 1,
});
var video = document.querySelector("#page5 #l video");
video.addEventListener("mouseover", function () {
  /*    video.style.opacity = 0;  */
  video.play();
});

var video = document.querySelector("#page5 #l video");
video.addEventListener("mouseleave", function () {
  video.pause();
  video.curruntTime = 0;
  /* video.style.opacity = 1; */
});

/*  gsap.from("#page6 #left h2", {
  y: 300,
  opacity: 0,
  delay: 3,
  scrollTrigger: {
    trigger: "#page6 #left h2",
     markers : true,
     top : 
    
  }
});  */

var page6 = document.querySelector("#page6 #right img");

page6.addEventListener("mouseover", function () {
  page6.style.scale = 0.9;
});
var page6 = document.querySelector("#page6 #right img");
var right = document.querySelector("#page6 #right");
page6.addEventListener("mouseleave", function () {
  page6.style.scale = 1;
});
var page4 = document.querySelector("#page4 #left img");

page4.addEventListener("mouseover", function () {
  page4.style.scale = 0.9;
});
var page4 = document.querySelector("#page4 #left img");

page4.addEventListener("mouseleave", function () {
  page4.style.scale = 1;
});

/*    gsap.registerPlugin(ScrollTrigger);
 
  gsap.from("#page8 p",{
  y :  -300,
   delay  :  2,
 
  
  } )*/
