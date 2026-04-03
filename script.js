
const images = [
  { url: "https://i.pinimg.com/736x/00/d3/77/00d3777dc64d2878e14e171512c87e59.jpg", title: "Sleepy Panda"},
  { url: "https://i.pinimg.com/736x/db/31/6e/db316e86276f65b54668ac6cea4569d0.jpg",title: "Reb Bug"},
  { url: "https://i.pinimg.com/736x/6e/aa/b4/6eaab4fc0b2b1992cee45dc3812ec5b7.jpg",title: "White Bunny"},
  { url: "https://i.pinimg.com/736x/de/a7/b7/dea7b7acffe3074cf0dc43d67e8c95dd.jpg",title: "Ducks"},
  { url: "https://i.pinimg.com/736x/4c/66/05/4c6605125ac8cd3c3745f71cb26fcab0.jpg",title: "Kittens"},
  { url: "https://i.pinimg.com/736x/57/48/21/574821a39139bdf7b056de62fb8905f6.jpg",title: "Beach"}
];

const gallery = document.getElementById("gallery");

// create cards
images.forEach((img, index) => {
  const card = document.createElement("div");
  card.classList.add("card");

  // first image active
  if (index === 0) card.classList.add("active");

  card.style.backgroundImage = `url(${img.url})`;

  card.innerHTML = `
    <div class="content">
      <h2>${img.title}</h2>
    </div>
  `;

  // hover effect
  card.addEventListener("mouseenter", () => {
    document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
    card.classList.add("active");
  });

  gallery.appendChild(card);
});
  


