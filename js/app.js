/* =========================================================
   SEMINARIO EN TIC
   JAVASCRIPT
========================================================= */


/* =========================================================
   MENÚ
========================================================= */

const menuLinks =
    document.querySelectorAll(".menu a");


menuLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            console.log(
                "Sección:",
                link.textContent.trim()
            );

        }
    );

});



/* =========================================================
   NAVBAR AL HACER SCROLL
========================================================= */

const navbar =
    document.querySelector(".navbar");


window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 50) {

            navbar.style.background =
                "rgba(5, 8, 13, 0.96)";

        } else {

            navbar.style.background =
                "rgba(7, 11, 18, 0.82)";

        }

    }
);



/* =========================================================
   ANIMACIÓN DE ELEMENTOS
========================================================= */

const animatedElements =
    document.querySelectorAll(
        ".info-card, " +
        ".revolution-card, " +
        ".iot-layer, " +
        ".flow-item, " +
        ".cycle-grid div, " +
        ".benefit"
    );


const animationObserver =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.style.opacity = "1";

                    entry.target.style.transform =
                        "translateY(0)";

                }

            });

        },
        {
            threshold: 0.15
        }
    );


animatedElements.forEach(element => {

    element.style.opacity = "0";

    element.style.transform =
        "translateY(30px)";

    element.style.transition =
        "opacity .7s ease, transform .7s ease";

    animationObserver.observe(element);

});



/* =========================================================
   TEMPERATURA SIMULADA
========================================================= */

let temperature = 23;


setInterval(() => {

    const change =
        (Math.random() - 0.5) * 0.4;

    temperature += change;

    temperature =
        Math.max(
            18,
            Math.min(
                30,
                temperature
            )
        );

    console.log(
        "Temperatura IoT:",
        temperature.toFixed(1),
        "°C"
    );

}, 3000);



/* =========================================================
   MENSAJE DE INICIO
========================================================= */

console.log(
    "===================================="
);

console.log(
    " SEMINARIO EN TIC"
);

console.log(
    " SMART HOME IoT"
);

console.log(
    " Sistema iniciado correctamente"
);

console.log(
    "===================================="
);