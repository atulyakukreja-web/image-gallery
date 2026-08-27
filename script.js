const images = [
    {
        title: "Misty Mountains",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Golden Forest",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Ocean Horizon",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Desert Dunes",
        category: "Travel",
        src: "https://images.unsplash.com/photo-1473580044384-7ba9967e16a0?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Modern Lines",
        category: "Architecture",
        src: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "City Geometry",
        category: "Architecture",
        src: "https://images.unsplash.com/photo-1480714378408-67cf0d13bc1b?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Mountain Road",
        category: "Travel",
        src: "https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Alpine Lake",
        category: "Nature",
        src: "https://images.unsplash.com/photo-1439853949127-fa647821eba0?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Quiet Portrait",
        category: "People",
        src: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Street Stories",
        category: "People",
        src: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Coastal Escape",
        category: "Travel",
        src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85"
    },
    {
        title: "Glass & Concrete",
        category: "Architecture",
        src: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=85"
    }
];

let filtered = [...images];
let current = 0;

function render(category = "All") {
    filtered =
        category === "All"
            ? [...images]
            : images.filter(x => x.category === category);

    document.getElementById("galleryGrid").innerHTML =
        filtered
            .map(
                (x, i) => `
                    <article
                        class="gallery-item"
                        onclick="openLightbox(${i})"
                    >
                        <img
                            src="${x.src}"
                            alt="${x.title}"
                            loading="lazy"
                        >

                        <div class="overlay">
                            <b>${x.title}</b>
                            <span>
                                ${x.category} · View image ↗
                            </span>
                        </div>
                    </article>
                `
            )
            .join("");

    document.getElementById("empty").style.display =
        filtered.length ? "none" : "block";

    document.getElementById("imageCount").textContent =
        `${filtered.length} images`;
}

document.querySelectorAll(".filter").forEach(btn => {
    btn.addEventListener("click", () => {
        document
            .querySelectorAll(".filter")
            .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        render(btn.dataset.category);
    });
});

function openLightbox(i) {
    current = i;

    updateLightbox();

    document
        .getElementById("lightbox")
        .classList.add("show");

    document.body.style.overflow = "hidden";
}

function updateLightbox() {
    const x = filtered[current];

    document.getElementById("lightboxImage").src = x.src;

    document.getElementById("lightboxImage").alt = x.title;

    document.getElementById("lightboxTitle").textContent =
        x.title;

    document.getElementById("lightboxMeta").textContent =
        `${x.category} · ${current + 1} of ${filtered.length}`;
}

function changeImage(dir) {
    current =
        (current + dir + filtered.length) %
        filtered.length;

    updateLightbox();
}

function closeLightbox() {
    document
        .getElementById("lightbox")
        .classList.remove("show");

    document.body.style.overflow = "";
}

document.addEventListener("keydown", e => {
    if (
        !document
            .getElementById("lightbox")
            .classList.contains("show")
    ) {
        return;
    }

    if (e.key === "ArrowLeft") {
        changeImage(-1);
    }

    if (e.key === "ArrowRight") {
        changeImage(1);
    }

    if (e.key === "Escape") {
        closeLightbox();
    }
});

document
    .getElementById("lightbox")
    .addEventListener("click", e => {
        if (e.target.id === "lightbox") {
            closeLightbox();
        }
    });

render();