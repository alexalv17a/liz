/* =====================================
   BOTÓN DE MÚSICA
===================================== */

const musicBtn = document.getElementById("music-btn");
const music = document.getElementById("bg-music");

let playing = false;

musicBtn.addEventListener("click", () => {

    if (!playing) {
        music.play();
        musicBtn.innerHTML = "⏸️";
        playing = true;
    } else {
        music.pause();
        musicBtn.innerHTML = "🎵";
        playing = false;
    }

});


/* =====================================
   CUENTA REGRESIVA
===================================== */

function updateCountdown() {

    const today = new Date();

    let year = today.getFullYear();

    let birthday = new Date(year, 5, 21);

    if (today > birthday) {
        birthday = new Date(year + 1, 5, 21);
    }

    const diff = birthday - today;

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));

    const hours = Math.floor(
        (diff % (1000 * 60 * 60 * 24))
        / (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (diff % (1000 * 60 * 60))
        / (1000 * 60)
    );

    const seconds = Math.floor(
        (diff % (1000 * 60))
        / 1000
    );

    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = hours;
    document.getElementById("minutes").textContent = minutes;
    document.getElementById("seconds").textContent = seconds;

}

updateCountdown();

setInterval(updateCountdown, 1000);


/* =====================================
   MENSAJE SECRETO
===================================== */

function toggleSecret() {

    const secret = document.getElementById("secret-message");

    if (
        secret.style.display === "none" ||
        secret.style.display === ""
    ) {

        secret.style.display = "block";

    } else {

        secret.style.display = "none";

    }

}


/* =====================================
   CONFETI
===================================== */

function launchConfetti() {

    const container =
        document.getElementById("confetti-container");

    for (let i = 0; i < 150; i++) {

        const confetti =
            document.createElement("div");

        confetti.innerHTML =
            Math.random() > 0.5
            ? "🎉"
            : "❤️";

        confetti.style.position = "fixed";

        confetti.style.left =
            Math.random() * 100 + "vw";

        confetti.style.top = "-50px";

        confetti.style.fontSize =
            Math.random() * 20 + 15 + "px";

        confetti.style.zIndex = "99999";

        confetti.style.pointerEvents = "none";

        const duration =
            Math.random() * 4 + 3;

        confetti.animate(
            [
                {
                    transform:
                    "translateY(0px) rotate(0deg)"
                },
                {
                    transform:
                    `translateY(${window.innerHeight + 100}px)
                    rotate(${Math.random()*720}deg)`
                }
            ],
            {
                duration:
                duration * 1000,

                easing:
                "linear"
            }
        );

        container.appendChild(confetti);

        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);

    }

}


/* =====================================
   ROSAS Y LIRIOS ANIMADOS
===================================== */

const petalsContainer =
    document.getElementById("petals-container");

function createPetal() {

    const petal =
        document.createElement("div");

    petal.classList.add("petal");

    const flowers = [
        "🌹",
        "🌷",
        "🌺",
        "💮"
    ];

    petal.innerHTML =
        flowers[
            Math.floor(
                Math.random() * flowers.length
            )
        ];

    petal.style.left =
        Math.random() * 100 + "vw";

    petal.style.fontSize =
        Math.random() * 20 + 15 + "px";

    petal.style.animationDuration =
        Math.random() * 8 + 7 + "s";

    petalsContainer.appendChild(petal);

    setTimeout(() => {
        petal.remove();
    }, 15000);

}

setInterval(createPetal, 500);


/* =====================================
   EFECTO APARICIÓN SUAVE
===================================== */

const observer =
new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.2
});

document
.querySelectorAll(
    ".section, .photo-block, .reason"
)
.forEach(element => {

    element.classList.add("hidden");

    observer.observe(element);

});


/* =====================================
   EFECTO CORAZONES
===================================== */

function createHeart() {

    const heart =
        document.createElement("div");

    heart.innerHTML = "❤️";

    heart.style.position = "fixed";

    heart.style.left =
        Math.random() * 100 + "vw";

    heart.style.bottom = "-30px";

    heart.style.fontSize =
        Math.random() * 15 + 15 + "px";

    heart.style.pointerEvents = "none";

    heart.style.zIndex = "10";

    document.body.appendChild(heart);

    const duration =
        Math.random() * 5000 + 4000;

    heart.animate(
        [
            {
                transform:
                "translateY(0px)",
                opacity: 1
            },
            {
                transform:
                "translateY(-100vh)",
                opacity: 0
            }
        ],
        {
            duration,
            easing: "linear"
        }
    );

    setTimeout(() => {
        heart.remove();
    }, duration);

}

setInterval(createHeart, 3500);


/* =====================================
   MENSAJE DE CUMPLEAÑOS
===================================== */

function birthdayCheck() {

    const now = new Date();

    if (
        now.getDate() === 21 &&
        now.getMonth() === 5
    ) {

        setTimeout(() => {

            alert(
                "🎂 ¡Feliz cumpleaños Liz! ❤️\n\nEspero que este día esté lleno de alegría, sonrisas y momentos inolvidables."
            );

        }, 3000);

    }

}

birthdayCheck();


/* =====================================
   INICIO
===================================== */

const phrases = [

"Gracias por alegrar mis días desde que te conocí ❤️",

"Me alegra mucho haberte conocido.",

"Tu forma de salir adelante es algo que admiro mucho.",

"Nunca cambies tu forma de ser.",

"Tu sonrisa tiene una forma muy bonita de alegrar los días.",

"Gracias por cada conversación y cada recuerdo.",

"Hay personas especiales y luego estás tú.",

"Si volviera a aquel ensayo, volvería a acercarme a hablarte.",

"Eres una persona increíble, Liz ❤️"

];

function newPhrase(){

    const random =
    Math.floor(Math.random() * phrases.length);

    document.getElementById("randomPhrase")
    .innerText = phrases[random];

}
function unlockMessage(){

    document.getElementById("lockedMessage")
    .style.display = "block";

    launchConfetti();

}
console.log(
    "Página de cumpleaños para Liz cargada correctamente ❤️"
);