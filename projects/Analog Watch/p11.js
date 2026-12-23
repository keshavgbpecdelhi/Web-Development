
const minHand = document.querySelector('.min-hand');
const hourHand = document.querySelector('.hour-hand');
const secHand = document.querySelector('.second-hand');

function clock() {
  const time = new Date();

  const hrs = time.getHours() % 12;
  const mins = time.getMinutes();
  const secs = time.getSeconds();
  const milliseconds = time.getMilliseconds();

  // Include smaller time units for smooth movement
  const seconds = secs + milliseconds / 1000;
  const minutes = mins + seconds / 60;
  const hours = hrs + minutes / 60;

  const hourDegrees = (hours * 30) - 90;
  const minuteDegrees = (minutes * 6) - 90;
  const secondDegrees = (seconds * 6) - 90;

  hourHand.style.transform = `rotate(${hourDegrees}deg)`;
  minHand.style.transform = `rotate(${minuteDegrees}deg)`;
  secHand.style.transform = `rotate(${secondDegrees}deg)`;
}

// Update every 50 milliseconds
setInterval(clock, 50);

clock();
