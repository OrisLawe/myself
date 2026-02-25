const profiles = [
    {
        name: "Christina Martha Meidisa Wungbele",
        nim: "2310020074",
        ttl: "Magelang, 25 Mei 2004",
        agama: "Katolik",
        asal: "Adonara",
        image: "image/image.png"
    },
    {
        name: "Maria Magistrani Ebo Ola",
        nim: "2310020103",
        ttl: "Yogyakarta, 7 Juni 2004",
        agama: "Katolik",
        asal: "Adonara",
        image: "image/Maria Magistrani Ebo Ola.jpeg"
    },
    {
        name: "Elisabeth Kewa Tukan",
        nim: "2310020104",
        ttl: "Lewoleba, 08 November 2004",
        agama: "Katolik",
        asal: "Lembata",
        image: "image/Elisabeth Kewa Tukan.jpeg"
    },
    {
        name: "Yeti Marsela Taek",
        nim: "2310020093",
        ttl: "Obenani, 17 Juli 2005",
        agama: "Katolik",
        asal: "Atambua",
        image: "image/Yeti Marsela Taek .jpeg"
    },
    {
        name: "Charnie Maria Matalu Banda",
        nim: "2310020078",
        ttl: "Kupang, 22 Agustus 2005",
        agama: "Kristen Protestan",
        asal: "Sumba Timur",
        image: "image/Charnie Maria Matalu Banda.jpeg"
    },
    {
        name: "Angrenisa Raga",
        nim: "2310020100",
        ttl: "Pariti, 19 Agustus 2005",
        agama: "Kristen Protestan",
        asal: "Pariti, Kab. Kupang",
        image: "image/Angrenisa Raga.jpeg"
    }
];

let currentIndex = 0;

function renderSlides() {
    const track = document.getElementById('carouselTrack');
    track.innerHTML = '';
    
    profiles.forEach((profile, index) => {
        const slide = document.createElement('div');
        slide.className = `carousel-slide ${index === currentIndex ? 'active' : ''}`;
        slide.innerHTML = `
            <div class="card">
                <div class="card-left">
                    <div class="profile-img-container">
                        <img src="${profile.image}" alt="${profile.name}">
                    </div>
                    <h1 class="name-title">${profile.name}</h1>
                    <div class="badge">MAHASISWA</div>
                </div>
                <div class="card-right">
                    <div class="info-row">
                        <i class="fa-solid fa-id-badge"></i>
                        <div class="info-content"><label>NIM</label><span>${profile.nim}</span></div>
                    </div>
                    <div class="info-row">
                        <i class="fa-solid fa-calendar-days"></i>
                        <div class="info-content"><label>TTL</label><span>${profile.ttl}</span></div>
                    </div>
                    <div class="info-row">
                        <i class="fa-solid fa-location-dot"></i>
                        <div class="info-content"><label>Asal</label><span>${profile.asal}</span></div>
                    </div>
                    <div class="info-row">
                        <i class="fa-solid fa-cross"></i>
                        <div class="info-content"><label>Agama</label><span>${profile.agama.toUpperCase()}</span></div>
                    </div>
                    <div class="ornament"></div>
                </div>
            </div>
            <div class="slide-counter">${index + 1} / ${profiles.length}</div>
        `;
        track.appendChild(slide);
    });
}

function nextSlide() {
    currentIndex = (currentIndex + 1) % profiles.length;
    renderSlides();
}

function prevSlide() {
    currentIndex = (currentIndex - 1 + profiles.length) % profiles.length;
    renderSlides();
}

function goToSlide(index) {
    currentIndex = index;
    renderSlides();
}

// Initialize
renderSlides();

// Touch/Swipe detection
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
}, false);

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
}, false);

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swiped left - go to next slide
            nextSlide();
        } else {
            // Swiped right - go to previous slide
            prevSlide();
        }
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') prevSlide();
    if (e.key === 'ArrowRight') nextSlide();
});
