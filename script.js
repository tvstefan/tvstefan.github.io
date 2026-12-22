const slides = [
    /*
        {
            images: [
                "images/albanija/1.jpg",
                "images/albanija/2.jpg",
                "images/albanija/3.jpg",
            ],
            text: "Izlet v Albanijo 🇦🇱"
        },
        {
            images: [
                "images/aranjuez/1.jpg",
                "images/aranjuez/2.jpg",
                "images/aranjuez/3.jpg",
            ],
            text: "🇪🇺 Erasmus+ izmenjava v Aranjuezu 🇪🇸"
        },
        {
            images: [
                "images/bohinj/1.jpg",
                "images/bohinj/2.jpg",
                "images/bohinj/3.jpg",
            ],
            text: "Naravoslovni tabor v Bohinju 🇸🇮"
        },
        {
            images: [
                "images/bruselj-interreg/1.jpg",
                "images/bruselj-interreg/2.jpg",
                "images/bruselj-interreg/3.jpg",
            ],
            text: "Nagradno Interreg potovanje v Bruselj 🇧🇪"
        },
        {
            images: [
                "images/dan-na-snegu/1.jpg",
                "images/dan-na-snegu/2.jpg",
                "images/dan-na-snegu/3.jpg",
            ],
            text: "Dan na snegu na Višarjah ⛷️"
        },
        {
            images: [
                "images/obisk-ijs/1.jpg",
                "images/obisk-ijs/2.jpg",
                "images/obisk-ijs/3.jpg",
            ],
            text: "Obisk Instituta Jožef Stefan v Ljubljani 🇸🇮"
        },
        {
            images: [
                "images/popri/1.jpg",
                "images/popri/2.jpg",
                "images/popri/3.jpg",
            ],
            text: "Podjetniško tekmovanje mladih POPRI 💼"
        },
        {
            images: [
                "images/rim1/1.jpg",
                "images/rim1/2.jpg",
                "images/rim1/3.jpg",
            ],
            text: "Izlet v Rim 🇮🇹"
        },
        {
            images: [
                "images/rim2/1.jpg",
                "images/rim2/2.jpg",
                "images/rim2/3.jpg",
            ],
            text: "Izlet v Rim 🇮🇹"
        },
        {
            images: [
                "images/spanci-v-ts/1.jpg",
                "images/spanci-v-ts/2.jpg",
                "images/spanci-v-ts/3.jpg",
            ],
            text: "🇪🇺 Erasmus+ izmenjava dijakov iz Aranjueza 🇪🇸"
        },
        {
            images: [
                "images/sportni-dan/1.jpg",
                "images/sportni-dan/2.jpg",
                "images/sportni-dan/3.jpg",
            ],
            text: "Športni dan 🏋🏻‍♀️"
        },
        {
            images: [
                "images/svedi-v-ts/1.jpg",
                "images/svedi-v-ts/2.jpg",
                "images/svedi-v-ts/3.jpg",
            ],
            text: "🇪🇺 Erasmus+ izmenjava dijakov iz Örebra 🇸🇪"
        },
        {
            images: [
                "images/svedska/1.jpg",
                "images/svedska/2.jpg",
                "images/svedska/3.jpg",
            ],
            text: "🇪🇺 Erasmus+ izmenjava v Örebru 🇸🇪"
        },
        {
            images: [
                "images/wels/1.jpg",
                "images/wels/2.jpg",
                "images/wels/3.jpg",
            ],
            text: "Tečaj varjenja in robotike v Welsu 🇦🇹"
        },
        {
            images: [
                "images/zagreb1/1.jpg",
                "images/zagreb1/2.jpg",
                "images/zagreb1/3.jpg",
            ],
            text: "Izlet v Zagreb 🇭🇷"
        },
        {
            images: [
                "images/zagreb2/1.jpg",
                "images/zagreb2/2.jpg",
                "images/zagreb2/3.jpg",
            ],
            text: "Izlet v Zagreb 🇭🇷"
        },
        {
            images: [
                "images/stem-teden1/1.jpg",
                "images/stem-teden1/2.jpg",
                "images/stem-teden1/3.jpg",
            ],
            text: "STEM teden 🦾"
        },
        {
            images: [
                "images/stem-teden2/1.jpg",
                "images/stem-teden2/2.jpg",
                "images/stem-teden2/3.jpg",
            ],
            text: "STEM teden 🔭"
        },
        {
            images: [
                "images/triglav/1.jpg",
                "images/triglav/2.jpg",
                "images/triglav/3.jpg",
            ],
            text: "Vzpon na Triglav 🇸🇮"
        },
        {
            images: [
                "images/sprejem1R/1.jpg",
                "images/sprejem1R/2.jpg",
                "images/sprejem1R/3.jpg",
            ],
            text: "Sprejem dijakov prvih razredov 🤓"
        },
        {
            images: [
                "images/ruse/1.jpg",
                "images/ruse/2.jpg",
                "images/ruse/3.jpg",
            ],
            text: "Obisk dijakov iz Ruš 🇸🇮"
        },
    {
        images: [
            "images/obisk-svedov-1/1.jpg",
            "images/obisk-svedov-1/2.jpg",
            "images/obisk-svedov-1/3.jpg",
        ],
        text: "Obisk švedskih dijakov iz Örebra 🇸🇪"
    },
    {
        images: [
            "images/rim-umetnost/1.jpg",
            "images/rim-umetnost/2.jpg",
            "images/rim-umetnost/3.jpg",
        ],
        text: "Muzej sodobne umetnosti v Rimu 🇮🇹"
    },
    {
        images: [
            "images/las-canteras-beach/1.jpg",
            "images/las-canteras-beach/2.jpg",
            "images/las-canteras-beach/3.jpg",
        ],
        text: "Dijaki 4.E razreda v Las Palmasu 🇪🇸"
    },
    {
        images: [
            "images/sola-laspalmas/1.jpg",
            "images/sola-laspalmas/2.jpg",
            "images/sola-laspalmas/3.jpg",
        ],
        text: "Delavnice na šoli IES Politecnico 🇮🇨"
    },
    {
        images: [
            "images/hrana-laspalmas/1.jpg",
            "images/hrana-laspalmas/2.jpg",
            "images/hrana-laspalmas/3.jpg",
        ],
        text: "Prepuščanje kulinaričnim užitkom Kanarskih otokov 🇮🇨"
    },
    {
        images: [
            "images/knjizni-sejem/1.jpg",
            "images/knjizni-sejem/2.jpg",
            "images/knjizni-sejem/3.jpg",
        ],
        text: "Dijaki drugih razredov na knjižnem sejmu 🇸🇮"
    },
    FROM HERE ON: open day
    {
        images: [
            "images/turisticneznamenitosti-laspalmas/1.jpg",
            "images/turisticneznamenitosti-laspalmas/2.jpg",
            "images/turisticneznamenitosti-laspalmas/3.jpg",
        ],
        text: "Erasmus+ na otoku Gran Canaria 🇪🇺"
    },
    {
        images: [
            "images/las-palmas-1/1.jpg",
            "images/las-palmas-1/2.jpg",
            "images/las-palmas-1/3.jpg",
        ],
        text: "Delavnice na otoku Gran Canaria 🇮🇨"
    },
    {
        images: [
            "images/sola-v-kulturi/1.jpg",
            "images/sola-v-kulturi/2.jpg",
            "images/sola-v-kulturi/3.jpg",
        ],
        text: "Šola v kulturi 🇸🇮"
    },
    {
        images: [
            "images/obisk-svedov-2/1.jpg",
            "images/obisk-svedov-2/2.jpg",
            "images/obisk-svedov-2/3.jpg",
        ],
        text: "Obisk švedskih dijakov iz Örebra 🇸🇪"
    },
    {
        images: [
            "images/rim-2r-1/1.jpg",
            "images/rim-2r-1/2.jpg",
            "images/rim-2r-1/3.jpg",
        ],
        text: "Dijaki drugih razredov v Rimu 🇮🇹"
    },
    {
        images: [
            "images/VR/1.jpg",
            "images/VR/2.jpg",
            "images/VR/3.jpg",
        ],
        text: "Tečaj VR programiranja 🥽"
    },
    {
        images: [
            "images/sport/1.jpg",
            "images/sport/2.jpg",
            "images/sport/3.jpg",
        ],
        text: "Športna tekmovanja 🏆"
    },
    {
        images: [
            "images/praksa/1.jpg",
            "images/praksa/2.jpg",
            "images/praksa/3.jpg",
        ],
        text: "Delovna praksa 🛠️"
    },
    {
        images: [
            "images/rastem/1.jpg",
            "images/rastem/2.jpg",
            "images/rastem/3.jpg",
        ],
        text: "Festival znanosti RaSTEM 🧠"
    },
    */
    {
        images: [
            "images/bozicni-odbojkarski-turnir/1.jpg",
            "images/bozicni-odbojkarski-turnir/2.jpg",
            "images/bozicni-odbojkarski-turnir/3.jpg",
        ],
        text: "Božični odbojkarski turnir 🎅"
    },
    {
        images: [
            "images/zmagovalci-bozicnega-odbojkarskega-turnirja/1.jpg",
            "images/zmagovalci-bozicnega-odbojkarskega-turnirja/2.jpg",
            "images/zmagovalci-bozicnega-odbojkarskega-turnirja/3.jpg",
        ],
        text: "Zmagovalci odbojkarskega turnirja 🏐"
    },
    {
        images: [
            "images/jezikovni-teden/1.jpg",
            "images/jezikovni-teden/2.jpg",
            "images/jezikovni-teden/3.jpg",
        ],
        text: "Jezikovni teden v Ljubljani 🇸🇮"
    },
    {
        images: [
            "images/turisticneznamenitosti-laspalmas/1.jpg",
            "images/turisticneznamenitosti-laspalmas/2.jpg",
            "images/turisticneznamenitosti-laspalmas/3.jpg",
        ],
        text: "Erasmus+ na otoku Gran Canaria 🇪🇺"
    },
];

let currentSlide = 0;

const displayTime = 4800;


function shuffleSlides() {
    /* Fisher-Yates shuffle */
    for (let i = slides.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [slides[i], slides[j]] = [slides[j], slides[i]];
    }
}

/* ================================
   SHOW SLIDE
================================ */


function showSlide() {

    const slide = slides[currentSlide];

    const images = [
        document.getElementById("image1"),
        document.getElementById("image2"),
        document.getElementById("image3")
    ];

    const photoCards = document.querySelectorAll(".photo-card");

    // Hide all cards initially
    photoCards.forEach(card => {
        card.style.display = "none";
    });

    // Display only the cards containing images
    slide.images.forEach((src, index) => {
        if (images[index] && src) {
            photoCards[index].style.display = "block";
        }
    });

    // Adjust layout according to the number of images
    const photoGrid = document.querySelector(".photo-grid");
    const imageCount = slide.images.filter(src => src).length;

    if (imageCount === 1) {
        photoGrid.style.gridTemplateColumns = "1fr";
    }
    else if (imageCount === 2) {
        photoGrid.style.gridTemplateColumns = "repeat(2, 1fr)";
    }
    else {
        photoGrid.style.gridTemplateColumns = "repeat(3, 1fr)";
    }

    // Fade images out
    images.forEach(image => {
        image.style.opacity = "0";
    });

    // Change images
    setTimeout(() => {

        images.forEach((image, index) => {
            image.src = slide.images[index] || "";
        });

        document.getElementById("description").textContent = slide.text;

        // Fade images back in
        images.forEach((image, index) => {
            if (slide.images[index]) {
                image.style.opacity = "1";
            }
        });

    }, 500);

    // Restart progress bar
    const progressBar = document.getElementById("progressBar");

    progressBar.style.transition = "none";
    progressBar.style.width = "0%";

    // Force browser to restart animation
    progressBar.offsetWidth;

    progressBar.style.transition = `width ${displayTime}ms linear`;
    progressBar.style.width = "100%";
}



/* ================================
   NEXT SLIDE
================================ */

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        shuffleSlides();
        currentSlide = 0;
    }

    showSlide();
}


/* ================================
   START
================================ */
shuffleSlides();

showSlide();

setInterval(nextSlide, displayTime);
