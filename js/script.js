// ==Welcome Text==
const welcomeText = document.getElementById("welcome-text");

// simpan nama di localStorage biar gak nanya terus
let userName = localStorage.getItem("userName");

if (!userName) {
    userName = prompt("Please enter your name:");
    if (userName && userName.trim() !== "") {
        localStorage.setItem("userName", userName);
    }
}

welcomeText.textContent = userName
    ? `Hi, ${userName} 👋`
    : "Hi, Guest 👋";

// ==Form Validation==
const form = document.getElementById("contactForm");
const resultDiv = document.getElementById("result");

form.addEventListener("submit", function (e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    // validasi kosong
    if (!name || !email || !phone || !message) {
        showMessage("Please fill in all fields ❗", "error");
        return;
    }

    // validasi email sederhana
    if (!email.includes("@")) {
        showMessage("Please enter a valid email 📧", "error");
        return;
    }

    // tampilkan hasil
    resultDiv.innerHTML = `
        <h3>Submitted Data</h3>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
    `;

    resultDiv.classList.add("show");

    form.reset();
});

function showMessage(text, type) {
    resultDiv.innerHTML = `
        <p class="${type}">${text}</p>
    `;

    setTimeout(() => {
        resultDiv.innerHTML = "";
    }, 3000);
}