const dropdown = document.querySelector('.drop-down');

const list = document.querySelector('.list');

const Selected = document.querySelector('.Selected')

dropdown.addEventListener('click', ()=>{
   list.classList.toggle('show');
})

list.addEventListener('click', (e)=>{
   const text = e.target.querySelector('.text');

   Selected.innerHTML = text.innerHTML;
 })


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