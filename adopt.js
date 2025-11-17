let registration = document.getElementById("reach");

registration.addEventListener("submit", async function(e) {
  e.preventDefault(); // stop immediate reload

  const data = {
    name: document.getElementById("username").value,
    password: document.getElementById("password").value,
    phone: document.getElementById("Phone Number").value,
    email: document.getElementById("email").value
  };

  try {
    const res = await fetch("http://localhost:5000/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });

    const result = await res.json();

    // show alert
    alert(result.message || "Your registration is successful");

    // ✅ reload form after alert is closed
    registration.reset();

  } catch (err) {
    console.error(err);
    alert("Server error, please try again later.");
  }
});
