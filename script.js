// ==========================================
// Color Palette Generator
// Author: M Mubbashir Idrees
// ==========================================

// ==============================
// Select Elements
// ==============================
const palette = document.getElementById("palette");
const previewBox = document.getElementById("colorPreview");
const previewHex = document.getElementById("previewHex");

const generateBtn = document.getElementById("generateBtn");
const downloadBtn = document.getElementById("downloadBtn");

const copyMessage = document.getElementById("copyMessage");

// ==============================
// Variables
// ==============================
let colors = [];

// ==============================
// Event Listeners
// ==============================
generateBtn.addEventListener("click", generatePalette);
downloadBtn.addEventListener("click", downloadPalette);

// Generate palette on page load
window.addEventListener("DOMContentLoaded", generatePalette);

// ==============================
// Generate Random Palette
// ==============================
function generatePalette() {

    colors = [];

    // Ensure 5 unique colors
    while (colors.length < 5) {

        const color = randomHex();

        if (!colors.includes(color)) {
            colors.push(color);
        }

    }

    renderPalette();

}

// ==============================
// Generate Random HEX
// ==============================
function randomHex() {

    const letters = "0123456789ABCDEF";

    let color = "#";

    for (let i = 0; i < 6; i++) {

        color += letters[Math.floor(Math.random() * 16)];

    }

    return color;

}

// ==============================
// Render Palette
// ==============================
function renderPalette() {

    palette.innerHTML = "";

    colors.forEach((color, index) => {

        const card = document.createElement("article");
        card.className = "color-card";

        card.innerHTML = `
            <div class="color-box" style="background:${color};"></div>

            <div class="color-info">

                <h3>${color}</h3>

                <button class="copy-btn">
                    📋 Copy HEX
                </button>

            </div>
        `;

        // Preview Color
        card.addEventListener("click", (e) => {

            // Prevent preview when copy button is clicked
            if (e.target.classList.contains("copy-btn")) return;

            previewBox.style.background = color;
            previewHex.textContent = color;

        });

        // Copy Button
        const copyBtn = card.querySelector(".copy-btn");

        copyBtn.addEventListener("click", (e) => {

            e.stopPropagation();

            copyColor(color);

        });

        palette.appendChild(card);

        // First color as default preview
        if (index === 0) {

            previewBox.style.background = color;
            previewHex.textContent = color;

        }

    });

}

// ==============================
// Copy Color
// Clipboard API
// ==============================
async function copyColor(color) {

    try {

        await navigator.clipboard.writeText(color);

        showMessage(`${color} copied successfully!`);

    } catch {

        showMessage("Failed to copy color.");

    }

}

// ==============================
// Success Message
// ==============================
function showMessage(message) {

    copyMessage.textContent = message;

    setTimeout(() => {

        copyMessage.textContent = "";

    }, 2000);

}

// ==============================
// Download Palette
// ==============================
function downloadPalette() {

    const content =
`Color Palette

${colors.join("\n")}
`;

    const blob = new Blob([content], {
        type: "text/plain"
    });

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;
    link.download = "color-palette.txt";

    link.click();

    URL.revokeObjectURL(url);

}