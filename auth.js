document.getElementById("authForm").addEventListener("submit", async (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const phone = document.getElementById("phone").value.trim();

  // Validate phone number
  if (!/^\d{10}$/.test(phone)) {
    alert("Phone number must be exactly 10 digits");
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, phone })
    });

    const data = await res.json();

    if (data.type === "register") {
      alert("Welcome! You have registered successfully.");
      localStorage.setItem("user", JSON.stringify({ id: data.user?.id, name }));
      window.location.href = "index.html"; // redirect to main site
    } else if (data.type === "login") {
      alert("Welcome back! You are logged in.");
      localStorage.setItem("user", JSON.stringify({ id: data.user.id, name: data.user.name }));
      window.location.href = "index.html"; // redirect to main site
    } else {
      alert(data.error);
    }
  } catch (err) {
    alert("Error: " + err.message);
  }
});
