document.getElementById('loginForm').addEventListener('submit', function(event) {
  event.preventDefault(); // Prevent form from submitting

  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  const errorMsg = document.getElementById('errorMsg');

  if (!username || !password) {
    errorMsg.textContent = "Please enter both username and password.";
  } else {
    errorMsg.textContent = "";
    alert("Login successful!\nUsername: " + username);
    // You can redirect or handle login here
  }
});
