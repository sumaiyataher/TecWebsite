// Example starter JavaScript for disabling form submissions if there are invalid fields
// Example starter JavaScript for disabling form submissions if there are invalid fields
// (function () {
//     'use strict'
  
//     // Fetch all the forms we want to apply custom Bootstrap validation styles to
   

  // preloader
  $(document).ready(function (params) {
    $('.js-preloader').preloadinator({
      scroll: false,
      minTime: 300,
      animation: 'fadeOut',
      animationDuration: 400,
    
    });

  
      $('.slider').slick({
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 2000,
    
      responsive: [
    
    
        {
          breakpoint: 991,
          settings: {
            autoplay: true,
            arrows:false,
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 767,
          settings: {
            autoplay: true,
            arrows:false,
            slidesToShow: 2,
            slidesToScroll: 1,
          }
        },
        {
          breakpoint: 575,
          settings: {
            autoplay: true,
            arrows:false,
            slidesToShow: 1,
            slidesToScroll: 1,
          }
        }
        // You can unslick at a given breakpoint now by adding:
        // settings: "unslick"
        // instead of a settings object
      ]
    
    });
   
// lightbox start
lightbox.option({
  'resizeDuration': 200,
  'wrapAround': true
})

  let countersStarted = false;
      const statsSection = document.getElementById('stats');
      const animateCounters = () => {
        if (countersStarted) return;
        countersStarted = true;
        document.querySelectorAll('.counter').forEach(counter => {
          const target = parseInt(counter.getAttribute('data-target'), 10);
          const duration = 1500;
          const startTime = performance.now();

          function update(now) {
            const progress = Math.min((now - startTime) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            counter.textContent = Math.floor(eased * target);
            if (progress < 1) {
              requestAnimationFrame(update);
            } else {
              counter.textContent = target;
            }
          }
          requestAnimationFrame(update);
        });
      };

      const observer = new IntersectionObserver(entries => {
        if (entries[0].isIntersecting) animateCounters();
      }, { threshold: 0.3 });
      observer.observe(statsSection);



// // counterUp
// $('.counter').counterUp({
//   delay: 10,
//   time: 1000
// });

  // FAQ Accordion
      document.querySelectorAll('.faq-q').forEach(btn => {
        btn.addEventListener('click', () => {
          const item = btn.parentElement;
          document.querySelectorAll('.faq-item').forEach(el => {
            if (el !== item) el.classList.remove('active');
          });
          item.classList.toggle('active');
        });
      });

        // Contact Form Feedback
     document.getElementById('contactForm').addEventListener('submit', e => {
      e.preventDefault();
       document.getElementById('formStatus').classList.remove('d-none');
     e.target.reset();
      });



        document.getElementById('newsForm').addEventListener('submit', e => {
        e.preventDefault();
        document.getElementById('newsStatus').classList.remove('d-none');
        e.target.reset();
      });

      


});


// const faqs= document.querySelectorAll(".faq");
// faqs.forEach(faq =>{
//   faq.addEventListener("click", () =>{
//     faq.classList.toggle("active");
//   })
// })

