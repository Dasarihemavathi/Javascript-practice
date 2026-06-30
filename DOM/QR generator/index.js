// Select elements
let img = document.getElementById("img");
let button = document.getElementById("button");
let input = document.getElementById("input");

// Hide the image initially
img.style.display = "none";

// Generate QR Code
button.addEventListener("click", () => {
    let text = input.value;

    if (text === "") {
        alert("Please enter some text or a URL.");
        img.style.display = "none";
    } else {
        img.src = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(text)}`;
        img.style.display = "block";
    }
});

// Generate QR Code when Enter key is pressed
input.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        button.click();
    }
});