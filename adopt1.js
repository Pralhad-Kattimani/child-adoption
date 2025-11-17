// -------------------- REGISTER --------------------
document.getElementById("registerForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const data = {
        name: document.getElementById("regName").value,
        password: document.getElementById("regPassword").value,
        phone: document.getElementById("regPhone").value,
        email: document.getElementById("regEmail").value
    };

    try {
        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(data)
        });

        const result = await response.json();
        alert(result.message || result.error);

        // ✅ Reload after clicking OK only if registration successful
        if (result.message === "User registered successfully") {
            location.reload();
        }
    } catch (err) {
        alert("Error connecting to server.");
        console.error(err);
    }
});

// -------------------- LOGIN --------------------
document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    try {
        const response = await fetch("http://localhost:5000/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password })
        });

        const result = await response.json();

        if (result.message === "Login successful") {
            alert("Login successful");

            // ✅ Save login state
            localStorage.setItem("isLoggedIn", "true");

            // ✅ Show nav links and agency section
            showLinks();
        } else {
            alert(result.error || "Login failed");
        }
    } catch (err) {
        alert("Error connecting to server.");
        console.error(err);
    }
});

// -------------------- TOGGLE LOGIN FORM --------------------
function toggleLogin() {
    const loginForm = document.getElementById("loginForm");
    const registerForm = document.getElementById("registerForm");

    if (loginForm.style.display === "none" || loginForm.style.display === "") {
        loginForm.style.display = "block";
        registerForm.style.display = "none";
    } else {
        loginForm.style.display = "none";
        registerForm.style.display = "block";
    }
}

// -------------------- SHOW LINKS + AGENCY INFO --------------------
function showLinks() {
    document.getElementById("navLinks").style.display = "block";
    document.getElementById("loginForm").style.display = "none";
    document.getElementById("registerForm").style.display = "none";
    document.querySelector(".toggle-btn").style.display = "none";

    // ✅ Show logout button
    document.getElementById("logoutBtn").style.display = "block";

    // ✅ Show agency section
    const agencySection = document.getElementById("agencyInfo");
    if (agencySection) {
        agencySection.style.display = "block";
        agencySection.classList.add("fade-in");
    }
}

// -------------------- LOGOUT --------------------
function logoutUser() {
    localStorage.removeItem("isLoggedIn");
    location.reload(); // Show login/register again
}

// -------------------- AUTO LOGIN CHECK --------------------
window.addEventListener("DOMContentLoaded", () => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn === "true") {
        showLinks();
    }
});
