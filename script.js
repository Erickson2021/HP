/* Nombre */
document.getElementById("nombre").textContent = "Julieta";

/* CELEBRAR */
function celebrar() {
    const audio = document.getElementById("musica");

    if (audio.paused) {
        audio.play();
    }

    lanzarConfetti();
}
audio.currentTime = 0;
audio.play();
lanzarConfetti();

/* MODAL */
function abrirModal() {
    document.getElementById("modal").style.display = "flex";
}

function cerrarModal() {
    document.getElementById("modal").style.display = "none";
}

/* CONFETTI */
function lanzarConfetti() {
    const canvas = document.getElementById("confettiCanvas");
    const ctx = canvas.getContext("2d");
    canvas.width = innerWidth;
    canvas.height = innerHeight;

    const piezas = [];
    for (let i = 0; i < 200; i++) {
        piezas.push({
            x: Math.random() * canvas.width,
            y: Math.random() * -canvas.height,
            size: Math.random() * 6 + 4,
            color: `hsl(${Math.random() * 360}, 100%, 85%)`,
            speed: Math.random() * 3 + 1
        });
    }

    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        piezas.forEach(p => {
            p.y += p.speed;
            if (p.y > canvas.height) p.y = -10;
            ctx.fillStyle = p.color;
            ctx.fillRect(p.x, p.y, p.size, p.size);
        });
        requestAnimationFrame(animar);
    }
    animar();
}

/* MODO NOCHE */
function toggleModoNoche() {
    document.body.classList.toggle("modoNoche");
}
