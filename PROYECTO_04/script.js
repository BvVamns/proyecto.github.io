const envelope = document.querySelector('.envelope-wrapper');
const letter = document.querySelector('.letter');
const music = document.getElementById("music");

// 🔊 INICIAR MÚSICA APENAS CARGA LA PÁGINA (mute)
window.addEventListener("DOMContentLoaded", () => {
    music.muted = true;           // Comienza sin sonido (obligatorio)
    music.currentTime = 0;
    music.play().catch(() => {}); // Chrome puede bloquear hasta la interacción
});

let firstUserInteraction = false;

// 👇 Primer clic en cualquier lugar → activar sonido
document.addEventListener("click", () => {
    if (!firstUserInteraction) {
        music.muted = false; // 🔊 Se activa el sonido real
        firstUserInteraction = true;
    }
}, { once: true });


// --------------------------------------------------
// 📌 TU LÓGICA ORIGINAL DEL SOBRE Y CARTA (SIN CAMBIOS)
// --------------------------------------------------
document.addEventListener('click', (e) => {

    // 1️⃣ ABRIR EL SOBRE
    if (
        e.target.matches(".envelope") ||
        e.target.matches(".tap-right") ||
        e.target.matches(".tap-left") ||
        e.target.matches(".heart")
    ) {
        envelope.classList.toggle('flap');
        return;
    }

    // 2️⃣ ABRIR/CERRAR LA CARTA
    if (e.target.matches(".envelope *")) {

        // ABRIR CARTA
        if (!letter.classList.contains('opened')) {

            letter.classList.add("letter-opening");

            setTimeout(() => {
                letter.classList.remove('letter-opening');
                letter.classList.add('opened');
            }, 500);

            envelope.classList.add("disable-envelope");

        } else { 
            // CERRAR CARTA
            letter.classList.add('closing-letter');
            envelope.classList.remove("disable-envelope");
            letter.classList.remove('opened');

            setTimeout(() => {
                letter.classList.remove('closing-letter');
                letter.classList.remove('opened');
            }, 500);
        }
    }
});


// 3️⃣ AL SALIR DE LA PÁGINA → APAGA LA MÚSICA
window.addEventListener("beforeunload", () => {
    music.pause();
    music.currentTime = 0;
});
