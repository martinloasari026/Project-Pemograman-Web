// Efek Mengetik Otomatis (Bahasa Inggris)
const teksTyping = "Web Developer & Informatics Student";
let idx = 0;

function typeWriter() {
    const el = document.getElementById("typing-text");
    if (el && idx < teksTyping.length) {
        el.innerHTML += teksTyping.charAt(idx);
        idx++;
        setTimeout(typeWriter, 80);
    }
}

// Fungsi Dark Mode (Tanpa Emoticon)
function toggleDarkMode() {
    const body = document.body;
    const btn = document.getElementById("theme-btn");

    body.classList.toggle("dark-theme");
    const cards = document.querySelectorAll(".content-card");
    cards.forEach(card => card.classList.toggle("dark-card"));

    // Perubahan teks tombol tanpa emoticon
    if (body.classList.contains("dark-theme")) {
        btn.innerText = "Light Mode";
        localStorage.setItem("theme-pref", "dark");
    } else {
        btn.innerText = "Dark Mode";
        localStorage.setItem("theme-pref", "light");
    }
}

window.onload = () => {
    typeWriter();
    if (localStorage.getItem("theme-pref") === "dark") {
        toggleDarkMode();
    }
};