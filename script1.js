
const box = document.querySelector('.centerer');

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      box.classList.add('show');   
      observer.unobserve(box);    
    }
  });
});

observer.observe(box);

const services = document.querySelector('.services');

const observer_third = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      services.classList.add('showin');
      observer_third.unobserve(services); 
    }
  });
});

observer_third.observe(services);


const current = document.querySelector('.current');

const observer_second = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      current.classList.add('showin');
      observer_second.unobserve(current); 
    }
  });
});

observer_second.observe(current);

const container = document.querySelector('.box-container');

const observer_fourth = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      container.classList.add('showing');
      observer_fourth.unobserve(container); 
    }
  });
});

observer_fourth.observe(container);

const slideshow = document.querySelector(".header");
const images = [
  "Tesla-Fleet-Group-Cars-S3XY.jpg",
  "825860.jpg",
  "1343627.png",
  "949334.jpg",
  "c6ff5ac8f057fd3abdcbeb332a7d4675.jpg",
  "thumb-1920-1154170.jpg",
  "cybertruck-feature.avif",
  "2025-Tesla-Model-Y-004-1080.jpg",
  "2025-Tesla-Model-Y-006-1080.jpg",
  "51576-tesla-semi-tesla-truck-hd-4k.jpg",
  "14505660-the-coolest-easter-eggs-in-a-tesla.jpg"
];

let index_second = 0;

function changeSlide() {
  const nextIndex = (index_second + 1) % images.length;

  const img = new Image();
  img.src = images[nextIndex];
  img.onload = () => {
    slideshow.style.setProperty("--next-bg", `url(${images[nextIndex]})`);
    slideshow.classList.add("fade");

    setTimeout(() => {
      slideshow.style.backgroundImage = `url(${images[nextIndex]})`;
      slideshow.classList.remove("fade");
      index_second = nextIndex;
    }, 1000); 
  };
}

setInterval(changeSlide, 3000);





window.addEventListener("scroll", () => {
  const texts = document.querySelectorAll(".myText");
  const triggerPoint = window.innerHeight * 0.9;

  texts.forEach(text => {
    text.classList.toggle("scrolled", window.scrollY > triggerPoint);
  });
});


const slides = document.querySelector('.slides');
const totalSlides = document.querySelectorAll('.slide').length;
let index = 0;

function nextSlide() {
  index = (index + 1) % totalSlides;
  slides.style.transform = `translateX(-${index * 100}%)`;
}

setInterval(nextSlide, 3000);
