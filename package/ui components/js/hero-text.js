const textHero = document.getElementById("hero-quote");
const textString = textHero.textContent;
const splitLetters = textString.split("");

// Clear original text
textHero.textContent = "";

splitLetters.forEach((letter, index) => {
    const span = document.createElement("span");
    // Match spacing to original text
    span.textContent = letter === " " ? "\u00A0" : letter;
    span.className = "letter";
    span.style.setProperty("--i", index);
    textHero.appendChild(span);
});