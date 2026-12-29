document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("portfolio-grid");

  fetch("gallery.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return response.json();
    })
    .then((albums) => {
      albums.forEach((album) => {
        const card = document.createElement("a");
        card.href = album.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.className = "album-card";

        const frame = document.createElement("div");
        frame.className = "thumb-frame";

        const img = document.createElement("img");
        img.src = album.thumbnail;
        img.alt = `${album.title} Cover`;
        img.loading = "lazy";

        frame.appendChild(img);

        const info = document.createElement("div");
        info.className = "album-info";

        const title = document.createElement("span");
        title.className = "album-title";
        title.textContent = album.title;

        const hint = document.createElement("span");
        hint.className = "album-link-hint";
        hint.innerHTML = "View Gallery &nearr;";

        info.appendChild(title);
        info.appendChild(hint);

        card.appendChild(frame);
        card.appendChild(info);
        grid.appendChild(card);
      });
    })
    .catch((error) => {
      console.error("Error loading gallery:", error);
      grid.innerHTML = "<p>Unable to load albums at the moment.</p>";
    });
});
