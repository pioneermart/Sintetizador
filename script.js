// Teclas del piano
const keys = document.querySelectorAll(".key");

// Crear contexto de audio
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// --- OSCILADOR 1 (existente) ---
const freq1Slider = document.getElementById("freq1-slider");
const wave1Select = document.getElementById("wave1-select");
const level1Slider = document.getElementById("level1-slider"); // Nuevo slider level para Osc 1
const freq1Value = document.getElementById("freq1-value");
const level1Value = document.getElementById("level1-value");

// --- OSCILADOR 2 (nuevo) ---
const freq2Slider = document.getElementById("freq2-slider");
const wave2Select = document.getElementById("wave2-select");
const level2Slider = document.getElementById("level2-slider");
const freq2Value = document.getElementById("freq2-value");
const level2Value = document.getElementById("level2-value");

// --- Actualizar displays ---
freq1Slider.addEventListener("input", () => freq1Value.textContent = freq1Slider.value + " Hz");
level1Slider.addEventListener("input", () => level1Value.textContent = level1Slider.value);
freq2Slider.addEventListener("input", () => freq2Value.textContent = freq2Slider.value + " Hz");
level2Slider.addEventListener("input", () => level2Value.textContent = level2Slider.value);

// --- Función para tocar nota (síntesis aditiva) ---
function playNote(n) {
    // Oscilador 1
    let f1 = parseFloat(freq1Slider.value) * Math.pow(2, n / 12);
    if (f1 > 20000) f1 = 20000;
    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.type = wave1Select.value;
    osc1.frequency.value = f1;
    gain1.gain.setValueAtTime(parseFloat(level1Slider.value), audioCtx.currentTime);

    // Oscilador 2
    let f2 = parseFloat(freq2Slider.value) * Math.pow(2, n / 12);
    if (f2 > 20000) f2 = 20000;
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.type = wave2Select.value;
    osc2.frequency.value = f2;
    gain2.gain.setValueAtTime(parseFloat(level2Slider.value), audioCtx.currentTime);

    // Mezclar ambos osciladores
    const masterGain = audioCtx.createGain();
    osc1.connect(gain1);
    osc2.connect(gain2);
    gain1.connect(masterGain);
    gain2.connect(masterGain);
    masterGain.connect(audioCtx.destination);

    // Iniciar y detener
    osc1.start();
    osc2.start();
    osc1.stop(audioCtx.currentTime + 0.5);
    osc2.stop(audioCtx.currentTime + 0.5);
}

// --- Click en teclas ---
keys.forEach(key => {
    key.addEventListener("click", () => {
        const n = parseInt(key.dataset.n);
        key.classList.add("active");
        setTimeout(() => key.classList.remove("active"), 150);
        playNote(n);
    });
});

// --- Teclado físico ---
document.addEventListener("keydown", e => {
    const keyEl = document.querySelector(`.key[data-key="${e.key.toLowerCase()}"]`);
    if (keyEl) {
        const n = parseInt(keyEl.dataset.n);
        keyEl.classList.add("active");
        setTimeout(() => keyEl.classList.remove("active"), 150);
        playNote(n);
    }
});
