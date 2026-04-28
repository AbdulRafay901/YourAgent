// Menu button Start

const menu = document.querySelectorAll("#menu");
const remove = document.querySelector("#remove");
// const section = document.querySelector(".section1-div2-hide");
const section1_div2 = document.querySelector(".section1-div2");
const icon_rotate = document.querySelector(".icon i");

menu.forEach((menus) => {

  menus.addEventListener("click", () => {
       icon_rotate.classList.add("icon-rotate");
       section1_div2.classList.add("section1-div2-show");
    
})
  

})




remove.addEventListener("click", (() => {
     section1_div2.classList.remove("section1-div2-show");
      icon_rotate.classList.remove("icon-rotate");
}))


// Menu button End




// Swiper 1 Start 

 var swiper = new Swiper(".mySwiper", {
      spaceBetween: 0,
      centeredSlides: true,
      loop: true,
       effect: 'fade',
      fadeEffect: {
        crossFade: true,
      },
      speed: 1500,
      autoplay: {
        delay: 2000,
        disableOnInteraction: false,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    // Swiper 1 End 



    // Slider 1 Start 

     var swiper = new Swiper(".mySwiper2", {
      slidesPerView: 1,
      spaceBetween: 30,
      loop: true,
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

    // Slider 2 End


    // Aos Library 

    AOS.init();