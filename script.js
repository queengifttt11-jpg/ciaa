
/* ==========================================
   ELEMENT
========================================== */

const pages = document.querySelectorAll(".page");

const startBtn = document.getElementById("startBtn");

const envelope = document.getElementById("envelope");

const restartBtns = document.querySelectorAll("#restartBtn");

const bgm = document.getElementById("bgm");

const hugBtn = document.getElementById("hugBtn");

const meterFill = document.getElementById("meterFill");

let currentPage = 1;

let heartInterval = null;


/* ==========================================
   SHOW PAGE
========================================== */

function showPage(id) {

    pages.forEach(page => {

        page.classList.remove("active");

    });

    const targetPage = document.getElementById(id);

    if (!targetPage) return;

    targetPage.classList.add("active");

    currentPage = Number(id.replace("page", ""));

    // HEART RAIN SAAT PAGE TERAKHIR

    if (currentPage === 8) {

        heartRain();

    }

}


/* ==========================================
   MUSIC
========================================== */

function playMusic() {

    if (!bgm) return;

    bgm.play().catch(error => {

        console.log("Musik menunggu interaksi pengguna.");

    });

}

document.addEventListener("click", function musicStart() {

    playMusic();

}, { once: true });


/* ==========================================
   PAGE 1 -> PAGE 2
========================================== */

if (startBtn) {

    startBtn.addEventListener("click", () => {

        showPage("page2");

        playMusic();

    });

}


/* ==========================================
   ENVELOPE
PAGE 2 -> PAGE 3
========================================== */

if (envelope) {

    envelope.addEventListener("click", () => {

        envelope.classList.add("open");

        if (meterFill) {

            meterFill.style.width = "25%";

        }

        setTimeout(() => {

            showPage("page3");

        }, 1200);

    });

}


/* ==========================================
   NEXT BUTTON
PAGE 3 -> PAGE 8
========================================== */

const nextBtns = document.querySelectorAll(".next");

nextBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        const activePage = btn.closest(".page");

        if (!activePage) return;

        const pageNumber = Number(
            activePage.id.replace("page", "")
        );

        const nextPageNumber = pageNumber + 1;

        const nextPage = document.getElementById(
            "page" + nextPageNumber
        );

        if (nextPage) {

            showPage("page" + nextPageNumber);

        }

    });

});


/* ==========================================
   RESTART
PAGE TERAKHIR -> PAGE 1
========================================== */

restartBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        currentPage = 1;

        // RESET ENVELOPE

        if (envelope) {

            envelope.classList.remove("open");

        }

        // RESET PROGRESS

        if (meterFill) {

            meterFill.style.width = "0%";

        }

        // RESET SCROLL FOTO DAN SURAT

        document.querySelectorAll(
            ".letter-scroll, .swipe-gallery"
        ).forEach(element => {

            element.scrollTo({

                left: 0,

                top: 0,

                behavior: "smooth"

            });

        });

        // KEMBALI KE PAGE 1

        showPage("page1");

    });

});


/* ==========================================
   HEART RAIN
========================================== */

function heartRain() {

    for (let i = 0; i < 80; i++) {

        setTimeout(() => {

            createHeart();

        }, i * 80);

    }

}


/* ==========================================
   CREATE HEART
========================================== */

function createHeart() {

    const heart = document.createElement("div");

    heart.className = "heart";

    heart.innerHTML = "🤍";

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize =
        (18 + Math.random() * 22) + "px";

    heart.style.animationDuration =
        (5 + Math.random() * 5) + "s";

    document.body.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 10000);

}


/* ==========================================
   FLOATING HEARTS
========================================== */

heartInterval = setInterval(() => {

    createHeart();

}, 1200);


/* ==========================================
   HUG BUTTON
OPTIONAL
========================================== */

if (hugBtn) {

    hugBtn.addEventListener("click", () => {

        for (let i = 0; i < 30; i++) {

            setTimeout(() => {

                createHeart();

            }, i * 60);

        }

        alert(
            "Makasih ya... Semoga kamu selalu bahagia 🤍"
        );

    });

}


/* ==========================================
   INITIAL PAGE
========================================== */

showPage("page1");
