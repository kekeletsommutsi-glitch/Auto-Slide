let images = [
  "https://images.pexels.com/photos/1955134/pexels-photo-1955134.jpeg",
  "https://images.pexels.com/photos/1659438/pexels-photo-1659438.jpeg",
  "https://images.pexels.com/photos/1723637/pexels-photo-1723637.jpeg",
  "https://images.pexels.com/photos/158063/bellingrath-gardens-alabama-landscape-scenic-158063.jpeg",
  "https://images.pexels.com/photos/1420440/pexels-photo-1420440.jpeg"
];

let slide = document.getElementById("slide");
let index = 0;
setInterval(function () {
  index++;
  if (index >= images.length) {
    index = 0;
  }
  slide.src = images[index];
}, 5000);