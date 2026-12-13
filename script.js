const MORSE_NUMBERS = {
    0: "-----",
    1: ".----",
    2: "..---",
    3: "...--",
    4: "....-",
    5: ".....",
    6: "-....",
    7: "--...",
    8: "---..",
    9: "----.",
};
const MORSE_CODE = {
    ...MORSE_NUMBERS,
    A: ".-",
    B: "-...",
    C: "-.-.",
    D: "-..",
    E: ".",
    F: "..-.",
    G: "--.",
    H: "....",
    I: "..",
    J: ".---",
    K: "-.-",
    L: ".-..",
    M: "--",
    N: "-.",
    O: "---",
    P: ".--.",
    Q: "--.-",
    R: ".-.",
    S: "...",
    T: "-",
    U: "..-",
    V: "...-",
    W: ".--",
    X: "-..-",
    Y: "-.--",
    Z: "--..",
    ".": ".-.-.-",
    ",": "--..--",
    "?": "..--..",
    "'": ".----.",
    "!": "-.-.--",
    "/": "-..-.",
    "&": ".-...",
    ":": "---...",
    ";": "-.-.-.",
    "=": "-...-",
    "+": ".-.-.",
    "-": "-....-",
    _: "..--.-",
    '"': ".-..-.",
    $: "...-..-",
    "@": ".--.-.",
};

const textInput = document.querySelector(".text-input");
const outputBox = document.querySelector(".modern-output");

function toMorse(text) {
    return text
        .trim()
        .split(/\s+/)
        .map((word) =>
            word
                .toUpperCase()
                .split("")
                .map((char) => MORSE_CODE[char] || "")
                .filter(Boolean)
                .join(" ")
        )
        .filter(Boolean)
        .join(" / ");
}

textInput.addEventListener("input", () => {
    outputBox.textContent = toMorse(textInput.value);
});