const form = document.getElementById("registrationForm");

form.addEventListener("submit", async (event) => {
  // Prevent Page Reload
  event.preventDefault();

  // Get Input Values
  const name = document.getElementById("name").value;
  const age = document.getElementById("age").value;
  const email = document.getElementById("email").value;

  // Create Object
  const userData = {
    name: name,
    age: Number(age),
    email: email,
  };

  try {
    // POST API Request
    const response = await fetch("http://localhost:5000/register", {
      method: "POST",

      headers: {
        "Content-Type": "application/json",
      },

      body: JSON.stringify(userData),
    });
    console.log(response);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message);
    }

    // Show Success Message
    document.getElementById("message").innerText = data.message;

    document.getElementById("message").style.color = "green";

    // Reset Form
    form.reset();

    console.log("Registered User:", data.user);
  } catch (error) {
    document.getElementById("message").innerText = error.message;

    document.getElementById("message").style.color = "red";

    console.log(error);
  }
});

// fetch("http://localhost:5000/register", {
//     method: "POST",
//     headers: {
//         "Content-Type": "application/x-www-form-urlencoded"
//     },
//     body: new URLSearchParams(userData)
// });

// Puc 