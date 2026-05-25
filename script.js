const hero = document.querySelector(".hero");

const images = [
  "https://images.unsplash.com/photo-1521334884684-d80222895322?q=80&w=1800",
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1800",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1800",
  "https://images.unsplash.com/photo-1520975928316-456b3c6a6f88?q=80&w=1800"
];

let i = 0;

function changeBg() {
  hero.style.backgroundImage =
    `linear-gradient(rgba(0,0,0,0.5),rgba(0,0,0,0.6)), url('${images[i]}')`;

  i = (i + 1) % images.length;
}

changeBg();
setInterval(changeBg, 4000);