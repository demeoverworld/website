
const mediaQuery = window.matchMedia('(max-width: 767px)');

function handleViewportChange(e) {
  if (e.matches) {

    const imagess = [
      document.getElementById('img1'),
      document.getElementById('img2'),
      document.getElementById('img3'),
      document.getElementById('img4'),
      document.getElementById('img5')
    ];
    
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      const height = window.innerHeight;
      const totalPhases = imagess.length;
      const phaseHeight = height * 0.8;
      const fadeZone = height * 0.16; 
    
      imagess.forEach((img, index) => {
        const start = index * phaseHeight;
        const end = start + phaseHeight;
    
        const progress = Math.min(Math.max((scrollY - start) / phaseHeight, 0), 1);
    
        const translateY = (1 - progress) * 10 - 5;
    
    
        if (scrollY >= start && scrollY < end - fadeZone) {
          img.style.opacity = 1;
        } else if (scrollY >= end - fadeZone && scrollY < end) {
          img.style.opacity = 1 - (scrollY - (end - fadeZone)) / fadeZone;
        } else {
          img.style.opacity = 0;
        }
    
     
        img.style.transform = `translateY(${translateY}px) scale(${1 - progress * 0.05})`;
      });
    });
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('show');
        } 
      });
    }, {
      threshold: 0.2
    });
    
    document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
    
    
  } else {
   
const imagess = [
  document.getElementById('img1'),
  document.getElementById('img2'),
  document.getElementById('img3'),
  document.getElementById('img4'),
  document.getElementById('img5')
];

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;
  const height = window.innerHeight;
  const totalPhases = imagess.length;
  const phaseHeight = height * 1.39;
  const fadeZone = height * 0.16; 

  imagess.forEach((img, index) => {
    const start = index * phaseHeight;
    const end = start + phaseHeight;

    const progress = Math.min(Math.max((scrollY - start) / phaseHeight, 0), 1);

    const translateY = (1 - progress) * 80 - 40; 


    if (scrollY >= start && scrollY < end - fadeZone) {
      img.style.opacity = 1;
    } else if (scrollY >= end - fadeZone && scrollY < end) {
      img.style.opacity = 1 - (scrollY - (end - fadeZone)) / fadeZone;
    } else {
      img.style.opacity = 0;
    }

 
    img.style.transform = `translateY(${translateY}px) scale(${1 - progress * 0.05})`;
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
    } 
  });
}, {
  threshold: 0.2
});

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  } 
}


handleViewportChange(mediaQuery);


mediaQuery.addEventListener('change', handleViewportChange);



