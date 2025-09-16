const emotions = {
    tristeza: "A digital illustration that conveys deep sadness, a person alone in the rain, cinematic lighting",
    libertad: "A surreal artwork that conveys freedom, a human flying in the sky, bright and vast landscape",
    redencion: "An epic painting that conveys redemption, a figure walking toward the light from darkness",
    felicidad: "A colorful vibrant artwork that conveys happiness, smiling people under the sun, joyful atmosphere"
};

function getRandomEmotion() {
    const keys = Object.keys(emotions);
    return keys[Math.floor(Math.random() * keys.length)];
}

function showLoading(show, msg = "Cargando...") {
    const loader = document.getElementById("loading");
    loader.textContent = msg;
    loader.style.display = show ? "block" : "none";
}

// ✅ Generar imagen con Craiyon usando proxy AllOrigins
async function generateImageCraiyon(prompt) {
    const proxyURL = "https://api.allorigins.win/raw?url=";
    const craiyonAPI = "https://backend.craiyon.com/generate";

    const response = await fetch(proxyURL + encodeURIComponent(craiyonAPI), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
    });

    if (!response.ok) {
        throw new Error("Error en Craiyon con proxy: " + response.statusText);
    }

    const data = await response.json();

    if (data.images && data.images.length > 0) {
        // Tomamos la primera de las 9 imágenes
        return "data:image/png;base64," + data.images[0];
    } else {
        throw new Error("Craiyon no devolvió imágenes.");
    }
}

async function generateArt() {
    const text = document.getElementById("text-input").value.trim().toLowerCase();
    if (text !== "generame una imagen") {
        alert("Por favor, escribe exactamente 'generame una imagen' para generar la imagen.");
        return;
    }

    showLoading(true, "Generando imagen... puede tardar unos segundos ⏳");
    const emotion = getRandomEmotion();
    const prompt = emotions[emotion];

    try {
        const imageURL = await generateImageCraiyon(prompt);

        const container = document.getElementById("image-container");
        container.innerHTML = "";

        const imageElement = document.createElement("img");
        imageElement.id = "generated-image";
        imageElement.alt = `Imagen de ${emotion}`;
        imageElement.src = imageURL;

        container.appendChild(imageElement);

        // Botón para guardar
        const saveBtn = document.getElementById("save-btn");
        saveBtn.style.display = "block";
        saveBtn.onclick = () => {
            const link = document.createElement("a");
            link.download = `imagen-${emotion}.png`;
            link.href = imageElement.src;
            link.click();
        };
    } catch (error) {
        const container = document.getElementById("image-container");
        container.innerHTML = "";

        const pre = document.createElement("pre");
        pre.textContent = "❌ Error:\n\n" + error;
        container.appendChild(pre);
    } finally {
        showLoading(false);
    }
}

document.getElementById("generate-btn").addEventListener("click", generateArt);





