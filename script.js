/* ===================== ELEMENTOS ===================== */
const musica = document.getElementById("musica");
const hearts = document.querySelector(".hearts");
const envelope = document.getElementById("envelope");
const textoCarta = document.getElementById("textoCarta");

let tocando = false;
let currentIndex = 0;
let autoSlideInterval;


/* ===================== MÚSICA ===================== */
function playPause() {
  tocando ? musica.pause() : musica.play();
  tocando = !tocando;
}


/* ===================== ENVELOPE ===================== */
function abrirEnvelope() {
  envelope.classList.toggle("open");

  const texto = localStorage.getItem("cartaTexto");
  if (!texto) {
    textoCarta.innerText = "Clique no botão acima, escreva seu texto e surpreenda ❤️";
  }
}


/* ===================== CARTA ===================== */
function atualizarCarta() {
  const texto = document.getElementById("textoUsuario").value;
  if (texto.trim() !== "") {
    textoCarta.innerText = texto;
  }
}

function salvarCarta() {
  const texto = document.getElementById("textoUsuario").value;
  if (texto.trim() !== "") {
    textoCarta.innerText = texto;
    localStorage.setItem("cartaTexto", texto);
    alert("Carta salva permanentemente ❤️");
  }
}

function carregarCarta() {
  const texto = localStorage.getItem("cartaTexto");
  if (texto) {
    textoCarta.innerText = texto;
  } else {
    textoCarta.innerText = "Clique no botão acima, escreva seu texto e surpreenda ❤️";
  }
}


/* ===================== CORAÇÕES ===================== */
function criarCoracao() {
  const c = document.createElement("div");
  c.classList.add("coracao");
  c.innerHTML = "❤️";
  c.style.left = Math.random() * 100 + "vw";
  c.style.fontSize = Math.random() * 20 + 20 + "px";
  c.style.animationDuration = Math.random() * 3 + 4 + "s";
  hearts.appendChild(c);
  setTimeout(() => c.remove(), 7000);
}
setInterval(criarCoracao, 300);


/* ===================== FOTOS ===================== */
function adicionarFotos(event) {
  const arquivos = event.target.files;
  let imagensSalvas = JSON.parse(localStorage.getItem("imagens")) || [];

  Array.from(arquivos).forEach(file => {
    const reader = new FileReader();
    reader.onload = () => {
      imagensSalvas.push(reader.result);
      localStorage.setItem("imagens", JSON.stringify(imagensSalvas));
      atualizarCarrossel();
    };
    reader.readAsDataURL(file);
  });
}


/* ===================== MÚSICA ONLINE ===================== */
function adicionarMusica() {
  const url = document.getElementById("musicURL").value;

  if (!url) {
    alert("Cole um link válido de música (.mp3)");
    return;
  }

  musica.src = url;
  musica.play();
  tocando = true;
}

function salvarMusica() {
  const url = document.getElementById("musicURL").value;

  if (!url) {
    alert("Cole um link válido de música para salvar.");
    return;
  }

  localStorage.setItem("musicaURL", url);
  alert("Música salva para sempre ❤️");
}


/* ===================== CARROSSEL ===================== */
function atualizarCarrossel() {
  const track = document.querySelector(".carousel__track");
  const thumbs = document.getElementById("thumbs");

  track.innerHTML = "";
  thumbs.innerHTML = "";

  const imagens = JSON.parse(localStorage.getItem("imagens")) || [];

  imagens.forEach((src, index) => {
    const li = document.createElement("li");
    const img = document.createElement("img");
    img.src = src;

    const thumb = document.createElement("img");
    thumb.src = src;
    thumb.onclick = () => goToSlide(index);

    li.appendChild(img);
    track.appendChild(li);
    thumbs.appendChild(thumb);
  });

  if (imagens.length === 0) {
    currentIndex = 0;
    return;
  }

  if (currentIndex >= imagens.length) {
    currentIndex = imagens.length - 1;
  }

  setActiveSlide(currentIndex);
  iniciarAutoSlide();
}

function setActiveSlide(index) {
  const slides = document.querySelectorAll(".carousel__track li");
  const thumbs = document.querySelectorAll(".carousel__thumbs img");

  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  thumbs.forEach((thumb, i) => {
    thumb.classList.toggle("active-thumb", i === index);
  });

  moverParaSlide(index);
}

function moverParaSlide(index) {
  const track = document.querySelector(".carousel__track");
  const slideWidth = document.querySelector(".carousel__track-container").offsetWidth;
  track.style.transform = `translateX(-${index * slideWidth}px)`;
}

function nextSlide() {
  const imagens = JSON.parse(localStorage.getItem("imagens")) || [];
  if (imagens.length === 0) return;

  currentIndex = (currentIndex + 1) % imagens.length;
  setActiveSlide(currentIndex);
}

function prevSlide() {
  const imagens = JSON.parse(localStorage.getItem("imagens")) || [];
  if (imagens.length === 0) return;

  currentIndex = (currentIndex - 1 + imagens.length) % imagens.length;
  setActiveSlide(currentIndex);
}

function goToSlide(index) {
  currentIndex = index;
  setActiveSlide(currentIndex);
}

function iniciarAutoSlide() {
  clearInterval(autoSlideInterval);
  autoSlideInterval = setInterval(() => {
    nextSlide();
  }, 4500);
}


/* ===================== CARREGAR DADOS ===================== */
function carregarDados() {
  const imagens = JSON.parse(localStorage.getItem("imagens")) || [];
  if (imagens.length > 0) {
    atualizarCarrossel();
  }

  const musicaURL = localStorage.getItem("musicaURL");
  if (musicaURL) {
    musica.src = musicaURL;
    musica.play().catch(() => {});
    tocando = true;
  }

  carregarCarta();
}

window.addEventListener("load", () => {
  carregarDados();
});
