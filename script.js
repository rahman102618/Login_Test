// REGISTER
function register() {
    let username = document.getElementById("regUsername").value;
    let password = document.getElementById("regPassword").value;

    if (username === "" || password === "") {
        alert("Isi semua data!");
        return;
    }

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let exists = users.find(u => u.username === username);
    if (exists) {
        alert("Username sudah digunakan!");
        return;
    }

    users.push({ username, password });
    localStorage.setItem("users", JSON.stringify(users));

    alert("Register berhasil!");
    window.location.href = "index.html";
}

// LOGIN
function login() {
    let username = document.getElementById("loginUsername").value;
    let password = document.getElementById("loginPassword").value;

    let users = JSON.parse(localStorage.getItem("users")) || [];

    let user = users.find(u => u.username === username && u.password === password);

    if (user) {
        // simpan session
        localStorage.setItem("loggedInUser", username);

        // pindah ke dashboard
        window.location.href = "dashboard.html";
    } else {
        alert("Username atau password salah!");
    }
}

// TAMPILKAN USER DI DASHBOARD
function loadDashboard() {
    let user = localStorage.getItem("loggedInUser");

    if (!user) {
        window.location.href = "index.html";
        return;
    }

    document.getElementById("welcomeText").innerText =
        "Selamat, " + user + " anda telah masuk dalam website ini";
}

// LOGOUT
function logout() {
    localStorage.removeItem("loggedInUser");
    window.location.href = "index.html";
}

// AUTO LOAD DASHBOARD
if (window.location.pathname.includes("dashboard.html")) {
    loadDashboard();
}