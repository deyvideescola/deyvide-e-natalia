document.addEventListener("DOMContentLoaded", function () {

    const heartButton = document.getElementById("heartButton");
    const startScreen = document.getElementById("startScreen");
    const mainContent = document.getElementById("mainContent");
    const bgMusic = document.getElementById("bgMusic");

/* =========================
       BOTÃO CORAÇÃO
    ========================== */

     heartButton.addEventListener("click", function(){

        bgMusic.volume = 0;
        bgMusic.play();
        
        let volume = 0;
        const fade = setInterval(()=>{
            if(volume < 0.5){
                volume += 0.02;
                bgMusic.volume = volume;
            } else {
                clearInterval(fade);
            }
        },100);

        mainContent.style.opacity = "1";
        startScreen.style.opacity = "0";
        setTimeout(()=>{
            startScreen.style.display="none";
        },1500);
    });

});

// ==============================
// CONFIGURAÇÃO DAS IMAGENS
// ==============================

const DATA_INICIO = "2025-12-05";

const IMAGES_FOLDER = "assets/images/";

const IMAGES = [
    "1.jpg",
    "2.jpg",
    "3.jpg",
    "4.jpg",
    "5.jpg",
    "6.jpg",
    "7.jpg",
    "8.jpg",
    "9.jpg",
    "10.jpg",
    "11.jpg",
    "12.jpg",
    "13.jpg"
];

// ==============================
// SLIDE CORRIGIDO
// ==============================

const mainImage = document.getElementById("mainImage");

let imagensCarregadas = [];
let currentIndex = 0;

// Pré-carregar imagens
function preloadImages() {
    IMAGES.forEach(nome => {
        const img = new Image();
        img.src = IMAGES_FOLDER + nome;

        img.onload = () => {
            imagensCarregadas.push(img.src);

            // Se for a primeira imagem carregada, mostrar imediatamente
            if (imagensCarregadas.length === 1) {
                mainImage.src = img.src;
            }
        };

        img.onerror = () => {
            console.warn("Imagem não encontrada:", img.src);
        };
    });
}

// Função de troca
function trocarImagem() {

    if (imagensCarregadas.length <= 1) return;

    currentIndex++;
    if (currentIndex >= imagensCarregadas.length) {
        currentIndex = 0;
    }

    mainImage.style.opacity = 0;

    setTimeout(() => {
        mainImage.src = imagensCarregadas[currentIndex];
        mainImage.style.opacity = 1;
    }, 500);
}

// Inicialização
preloadImages();

// Iniciar slide após pequeno tempo
setTimeout(() => {
    setInterval(trocarImagem, 4000);
}, 2000);

// ==============================
// CONTADOR CORRIGIDO (SEM HORAS)
// ==============================

function calcularTempo() {

    const inicio = new Date(DATA_INICIO);
    const hoje = new Date();

    let anos = hoje.getFullYear() - inicio.getFullYear();
    let meses = hoje.getMonth() - inicio.getMonth();
    let dias = hoje.getDate() - inicio.getDate();

    if (dias < 0) {
        const ultimoMes = new Date(hoje.getFullYear(), hoje.getMonth(), 0);
        dias += ultimoMes.getDate();
        meses--;
    }

    if (meses < 0) {
        meses += 12;
        anos--;
    }

    document.getElementById("years").innerText = anos;
    document.getElementById("months").innerText = meses;
    document.getElementById("days").innerText = dias;
}

setInterval(calcularTempo, 1000);
calcularTempo();

// ==============================
// CONTROLE DE MÚSICA E VÍDEO
// ==============================

const bgMusic = document.getElementById("bgMusic");
const romanticVideo = document.getElementById("romanticVideo");

// Forçar autoplay (alguns navegadores exigem interação)
bgMusic.volume = 1.5;

window.addEventListener("load", () => {
    bgMusic.play().catch(() => {
        console.log("Autoplay bloqueado pelo navegador.");
    });
});

// Pausar música quando vídeo tocar
romanticVideo.addEventListener("play", () => {
    bgMusic.pause();
});

// Voltar música quando vídeo pausar
romanticVideo.addEventListener("pause", () => {
    bgMusic.play().catch(() => {});
});

romanticVideo.addEventListener("ended", () => {
    bgMusic.play().catch(() => {});
});