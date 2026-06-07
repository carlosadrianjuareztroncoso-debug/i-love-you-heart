const container = document.getElementById("heart-container");

const puntos = [];

const escala = 18;

const centerX = window.innerWidth / 2;

const centerY = window.innerHeight / 2 - 80;

// Generar puntos del corazón
for (let t = 0; t < Math.PI * 2; t += 0.02) {
  const x = 16 * Math.pow(Math.sin(t), 3);

  const y =
    13 * Math.cos(t) -
    5 * Math.cos(2 * t) -
    2 * Math.cos(3 * t) -
    Math.cos(4 * t);

  puntos.push({
    x: centerX + x * escala,
    y: centerY - y * escala,
  });
}

// Locomotora
const locomotora = document.createElement("div");

locomotora.className = "love";

locomotora.textContent = "I Love You";

locomotora.style.zIndex = 999;

locomotora.style.transform = "scale(1.5)";

locomotora.style.textShadow = `
0 0 10px #ff69b4,
0 0 20px #ff69b4,
0 0 40px #ff1493,
0 0 80px #ff1493,
0 0 160px #ff1493
`;

container.appendChild(locomotora);

let indice = 0;

let contador = 0;

const estela = [];

function animar() {
  const punto = puntos[indice];

  locomotora.style.left = punto.x + "px";

  locomotora.style.top = punto.y + "px";

  contador++;

  if (contador % 4 === 0) {
    const texto = document.createElement("div");

    texto.className = "love";

    texto.textContent = "I Love You";

    texto.style.left = punto.x + "px";

    texto.style.top = punto.y + "px";

    texto.style.opacity = 1;

    container.appendChild(texto);

    estela.push({
      elemento: texto,
      vida: 1,
    });
  }

  indice++;

  if (indice >= puntos.length) {
    indice = 0;
  }

  for (let i = estela.length - 1; i >= 0; i--) {
    estela[i].vida -= 0.002;

    estela[i].elemento.style.opacity = estela[i].vida;

    const escalaTexto = 0.8 + estela[i].vida * 0.6;

    estela[i].elemento.style.transform = `scale(${escalaTexto})`;

    if (estela[i].vida <= 0) {
      estela[i].elemento.remove();

      estela.splice(i, 1);
    }
  }

  requestAnimationFrame(animar);
}

animar();
