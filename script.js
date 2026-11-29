'use strict';

// https://preview.uideck.com/items/fancy/#


window.addEventListener('load', function() {
  const preloader = document.getElementById('preloader');
  
  setTimeout(function() {
    preloader.classList.add('fade-out');
  }, 5000); 
});

const hamburgerBtn = document.querySelector(".navbar-toggler")
const hamburgerIcon = document.querySelector('.navbar-toggler > span')
hamburgerBtn.addEventListener('click',()=>{
    hamburgerIcon.classList.toggle('use')
})

let sliderEl = document.querySelectorAll('.first-section-wrapper')
let btnNextSlide = document.querySelector('.next-slider')
let btnPrevSlide = document.querySelector('.prev-slider')
let indexSlide = 0
btnPrevSlide.addEventListener('click', (e) => {
    e.preventDefault()
    prevSlide()
})
btnNextSlide.addEventListener('click', (e) => {
    e.preventDefault()
    nextSlide()
})

function nextSlide() {
    indexSlide = (indexSlide + 1) % sliderEl.length
    sliderEl.forEach(e => e.classList.remove('active'))
    sliderEl[indexSlide].classList.add('active')
    resetTimer()
}

function prevSlide() {
    indexSlide == 0 ? indexSlide = sliderEl.length - 1 : indexSlide--
    sliderEl.forEach(e => e.classList.remove('active'))
    sliderEl[indexSlide].classList.add('active')
    resetTimer()
}
let timer = setInterval(nextSlide, 5000)
function resetTimer() {
    clearInterval(timer)
    timer = setInterval(nextSlide, 5000)
}
const sections = document.querySelectorAll('section')
const headerLiA = document.querySelectorAll('.ul-nav > li > a')
let current;

window.addEventListener('scroll', () => {
    sections.forEach(element => {
        const sectionTop = element.offsetTop
        const sectionHeight = element.clientHeight
        if (pageYOffset >= sectionTop - sectionHeight / 3) {
            current = element.getAttribute('id')
        }
    })
    console.log(current)
    if(current == 'home'){
        document.querySelector(`.${current} > text-box`).classList.add('anim')
    }
    headerLiA.forEach(item => {
        item.classList.remove('selected')
        if (item.classList.contains(current)) {
            item.classList.add('selected')
        }
    })
})

document.addEventListener('DOMContentLoaded', function () {

    var grid = document.querySelector('.grid');

    imagesLoaded(grid, function () {
        var iso = new Isotope(grid, {
            itemSelector: '.grid-item',
            layoutMode: 'masonry'
        });

        var filterButtons = document.querySelectorAll('.portfolio-btn-wrapper .portfolio-btn');

        filterButtons.forEach(function (button) {
            button.addEventListener('click', function () {
                var filterValue = this.getAttribute('data-filter');

                iso.arrange({ filter: filterValue });

                document.querySelector('.portfolio-btn-wrapper .active').classList.remove('active');
                this.classList.add('active');
            });
        });
    });

    Fancybox.bind("[data-fancybox]", {
        Carousel: {
            Thumbs: false,
            Toolbar: {
                display: {
                    left: [],
                    middle: [],
                    right: ["close"],
                },
            },
            Zoomable: {
                Panzoom: {
                    maxScale: "cover",
                    panMode: "mousemove",
                    mouseMoveFactor: 1.1,
                },
            },
        },
    });
});

let swiper = new Swiper('.mySwiper', {
        slidesPerView: 16,
        spaceBetween: 10,
         breakpoints: {
          '@0.00': {
            slidesPerView: 1,
            spaceBetween: 10,
          },
          '@0.75': {
            slidesPerView: 2,
            spaceBetween: 20,
          },
          '@1.00': {
            slidesPerView: 3,
            spaceBetween: 40,
          },
          '@1.50': {
            slidesPerView: 4,
            spaceBetween: 50,
          },
        },
      });

      window.addEventListener('scroll',()=>{
        if(window.pageYOffset > 75){
            document.querySelector('.go-top').classList.add('show')
            document.querySelector('header').style.padding = '2px 0 2px'
        }else{
            document.querySelector('header').style.padding = '10px 0 10px'
            document.querySelector('.go-top').classList.remove('show')
        }
      })

      const revealElements = document.querySelectorAll('.reveal');

const options = {
  root: null,
  rootMargin: '0px 0px -100px 0px', 
  threshold: 0
};

const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const element = entry.target;

      if (element.classList.contains('reveal-left')) {
        element.classList.add('active');
      } 
      else if (element.classList.contains('reveal')) {
        const parentSection = element.closest('.third-section');
        if (parentSection) {
          const sectionReveals = Array.from(parentSection.querySelectorAll('.reveal'));
          const index = sectionReveals.indexOf(element);
          element.style.transitionDelay = `${index * 0.15}s`;
        }
        element.classList.add('active');
      }

      observer.unobserve(element);
    }
  });
}, options);

document.querySelectorAll('.reveal, .reveal-left').forEach(el => {
  observer.observe(el);
});