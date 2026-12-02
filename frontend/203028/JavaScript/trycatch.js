let age = 18;

try {
  if (age < 18) {
    throw new Error("Age at least 18, You are eligible.");
  }
  console.log(" You are eligible.");
} catch (error) {
  console.log(error.message);
} finally {
  console.log("This block will always execute.");
}

// -----------------------------------------------------------------------------------

function login(password) {
  try {
    if (password == "") {
      throw new Error("Password cannot be empty.");
    }
    console.log("login successful.");
  } catch (error) {
    console.log("Password cannot be empty.");
  }
}
login("6786")