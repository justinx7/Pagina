//==============================
// CONFIGURACIÓN
//==============================

const defaultConfig = {
    name: "Juneydelin",
    date: "2026-09-12T18:00:00",
    location: "Casa de Habitación",
    mapUrl: "https://maps.google.com",
    mainPhoto: "foto.png",
    musicUrl: "audio.mp3",
    gallery: [],
    message: "Hay momentos en la vida que son especiales por sí solos, pero compartirlos con las personas que más quieres los convierte en inolvidables. ¡Acompáñame a celebrar mis 15 años!",
    colorPrimary: "#009B77",
    colorAccent: "#D4AF37",
    whatsapp: "50588123857"
};

let config = JSON.parse(localStorage.getItem("quince_config")) || defaultConfig;

//==============================
// ELEMENTOS
//==============================

const bgMusic = document.getElementById("bg-music");
const musicSource = document.getElementById("music-source");

//==============================
// APLICAR CONFIGURACIÓN
//==============================

function applyConfig(){

    document.getElementById("welcome-name").textContent = config.name;
    document.getElementById("hero-name").textContent = config.name;
    document.getElementById("footer-name").textContent = config.name;

    document.getElementById("main-message").textContent = config.message;

    document.getElementById("event-location-text").textContent = config.location;

    document.getElementById("main-photo").src = config.mainPhoto;

    document.getElementById("btn-map").href = config.mapUrl;

    musicSource.src = config.musicUrl;

    document.documentElement.style.setProperty("--primary-color", config.colorPrimary);
    document.documentElement.style.setProperty("--accent-color", config.colorAccent);

}
//==============================
// MÚSICA
//==============================

let isPlaying = false;

const btnMusic = document.getElementById("btn-music");

btnMusic.addEventListener("click", () => {

    if(isPlaying){

        bgMusic.pause();

        btnMusic.innerHTML =
        '<i class="fa-solid fa-music"></i>';

    }else{

        bgMusic.play();

        btnMusic.innerHTML =
        '<i class="fa-solid fa-pause"></i>';

    }

    isPlaying = !isPlaying;

});

//==============================
// ABRIR INVITACIÓN
//==============================

document.getElementById("btn-open")
.addEventListener("click",()=>{

    document
    .getElementById("welcome-screen")
    .classList.add("hidden");

    document
    .getElementById("main-content")
    .classList.remove("hidden");

    if(!isPlaying){

        bgMusic.play().catch(()=>{});

        isPlaying=true;

        btnMusic.innerHTML =
        '<i class="fa-solid fa-pause"></i>';

    }

});

//==============================
// CUENTA REGRESIVA
//==============================

function updateCountdown(){

    const target =
    new Date(config.date).getTime();

    const now =
    new Date().getTime();

    const distance =
    target-now;

    if(distance<=0){

        document.getElementById("days").textContent="00";
        document.getElementById("hours").textContent="00";
        document.getElementById("minutes").textContent="00";
        document.getElementById("seconds").textContent="00";

        return;
    }

    const days =
    Math.floor(distance/(1000*60*60*24));

    const hours =
    Math.floor((distance%(1000*60*60*24))/(1000*60*60));

    const minutes =
    Math.floor((distance%(1000*60*60))/(1000*60));

    const seconds =
    Math.floor((distance%(1000*60))/1000);

    document.getElementById("days").textContent =
    String(days).padStart(2,"0");

    document.getElementById("hours").textContent =
    String(hours).padStart(2,"0");

    document.getElementById("minutes").textContent =
    String(minutes).padStart(2,"0");

    document.getElementById("seconds").textContent =
    String(seconds).padStart(2,"0");

}

setInterval(updateCountdown,1000);
updateCountdown();
//==============================
// GALERÍA
//==============================

function loadGallery(){

    const gallery =
    document.getElementById("gallery-grid");

    gallery.innerHTML="";

    config.gallery.forEach(photo=>{

        const img =
        document.createElement("img");

        img.src = photo;

        img.alt = "Foto";

        gallery.appendChild(img);

    });

}

//==============================
// BOTÓN WHATSAPP
//==============================

document
.getElementById("btn-rsvp")
.addEventListener("click",(e)=>{

    e.preventDefault();

    
const mensaje =
`Hola ${config.name} 😊

Confirmo mi asistencia a tus 15 años.

Nombre:
Número de acompañantes:

¡Nos vemos ese día! 💚`;

    window.open(

`https://wa.me/${config.whatsapp}?text=${encodeURIComponent(mensaje)}`,

"_blank"

);

});

//==============================
// COMPARTIR INVITACIÓN
//==============================

document
.getElementById("btn-share-wa")
.addEventListener("click",()=>{

const texto=

`Te invito a mis 15 años 💖
${window.location.href}`;

window.open(

`https://wa.me/?text=${encodeURIComponent(texto)}`,

"_blank"

);

});

//==============================
// GUARDAR CONFIGURACIÓN
//==============================

const form =
document.getElementById("admin-form");

form.addEventListener("submit",(e)=>{

e.preventDefault();

config.name =
document.getElementById("input-name").value;

config.date =
document.getElementById("input-date").value;

config.location =
document.getElementById("input-location").value;

config.mapUrl =
document.getElementById("input-map-url").value;

config.mainPhoto =
document.getElementById("input-main-photo").value;

config.musicUrl =
document.getElementById("input-music-url").value;

config.message =
document.getElementById("input-message").value;

config.colorPrimary =
document.getElementById("input-color-primary").value;

config.colorAccent =
document.getElementById("input-color-accent").value;

config.whatsapp =
document.getElementById("input-whatsapp").value;

localStorage.setItem(
"quince_config",
JSON.stringify(config)
);

applyConfig();

loadGallery();

alert("Cambios guardados correctamente.");

});

//==============================
// INICIALIZACIÓN
//==============================

applyConfig();

loadGallery();

updateCountdown();