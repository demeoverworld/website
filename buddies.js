const halfCirclePupils = document.querySelectorAll('.half-circle .pupil');
const MAX_MOVE_HALF = 10;
const MAX_MOVE_MOUTH = 3; 

document.addEventListener('mousemove', e => {
  halfCirclePupils.forEach(pupil => {
    const parent = pupil.parentElement;
    const rect = parent.getBoundingClientRect();

    const pupilCenterX = rect.left + pupil.offsetLeft + pupil.offsetWidth / 2;
    const pupilCenterY = rect.top + pupil.offsetTop + pupil.offsetHeight / 2;

    const dx = e.clientX - pupilCenterX;
    const dy = e.clientY - pupilCenterY;

    const angle = Math.atan2(dy, dx);

    const x = Math.cos(angle) * MAX_MOVE_HALF;
    const y = Math.sin(angle) * MAX_MOVE_HALF;

    pupil.style.transform = `translate(${x}px, ${y}px)`;
  });
});

const squareEyes = document.querySelectorAll('.square .eye');
const MAX_MOVE_EYE = 4;     
const MAX_MOVE_PUPIL = 8;   

document.addEventListener('mousemove', e => {
  squareEyes.forEach(eye => {
    const rect = eye.getBoundingClientRect();
    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - eyeCenterX;
    const dy = e.clientY - eyeCenterY;
    const distance = Math.sqrt(dx * dx + dy * dy);

 
    const normalizedX = dx / distance;
    const normalizedY = dy / distance;

 
    const moveEyeX = normalizedX * MAX_MOVE_EYE;
    const moveEyeY = normalizedY * MAX_MOVE_EYE;
    eye.style.transform = `translate(${moveEyeX}px, ${moveEyeY}px)`;

   
    const pupil = eye.querySelector('.pupil');
    if (pupil) {
      const movePupilX = normalizedX * MAX_MOVE_PUPIL;
      const movePupilY = normalizedY * MAX_MOVE_PUPIL;
      pupil.style.transform = `translate(calc(-50% + ${movePupilX}px), calc(-50% + ${movePupilY}px))`;
    }
  });
});



const pupils = document.querySelectorAll('.pupil_black');
const MAX_MOVE = 4;


if(pupils)

document.addEventListener('mousemove', e => {
  pupils.forEach(pupil => {
    const eye = pupil.parentElement;
    const rect = eye.getBoundingClientRect();

    const eyeCenterX = rect.left + rect.width / 2;
    const eyeCenterY = rect.top + rect.height / 2;

    const dx = e.clientX - eyeCenterX;
    const dy = e.clientY - eyeCenterY;
    const angle = Math.atan2(dy, dx);

    const moveX = Math.cos(angle) * MAX_MOVE;
    const moveY = Math.sin(angle) * MAX_MOVE;

    pupil.style.transform = `translate(calc(-50% + ${moveX}px), calc(-50% + ${moveY}px))`;
  });
});

const line = document.querySelector('.line');

document.addEventListener('mousemove', e => {
  const screenMiddle = window.innerWidth / 2;

  if (e.clientX > screenMiddle) {

    line.style.transform = 'rotate(90deg)';
  } else {

    line.style.transform = 'rotate(0deg)';
  }
});

const mouth = document.querySelector('.mouth'); 

document.addEventListener('mousemove', e => {
  const middle = window.innerWidth / 2;

  if (e.clientX > middle) {
   
    mouth.style.width = "25px";
    mouth.style.height = "25px";
    mouth.style.borderRadius = "100px";
  } else {
 
    mouth.style.width = "35px";
    mouth.style.height = "15px";
    mouth.style.borderRadius = "0 0 100px 100px"; 
    mouth.style.left = "43%";
    mouth.style.top = "45%";
    mouth.style.backgroundColor = "#000";
  }
});

const squares = document.querySelectorAll('.square');

document.addEventListener('mousemove', e => {
  const middle = window.innerWidth / 2;

  squares.forEach(square => {
    if (e.clientX > middle) {
      square.style.transform = 'skew(-7deg)';
    } else {
      square.style.transform = 'skew(0deg)';
    }
  });
});

const circle = document.querySelector('.half-circle');


document.addEventListener('mousemove', e => {
  const middle = window.innerWidth / 2;

 
    if (e.clientX > middle) {
      circle.style.transform = 'skew(-7deg)';
    } else {
      circle.style.transform = 'skew(0deg)';
    }
});

