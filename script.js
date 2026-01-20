function register() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    if (username === "" || password === "") {
        message.style.color = "yellow";
        message.innerText = "Please fill all fields";
        return;
    }

    localStorage.setItem("user", username);
    localStorage.setItem("pass", password);

    message.style.color = "#00ffcc";
    message.innerText = "Registration successful!";
}

function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;
    const message = document.getElementById("message");

    const storedUser = localStorage.getItem("user");
    const storedPass = localStorage.getItem("pass");

    if (username === storedUser && password === storedPass) {
        window.location.href = "dashboard.html";
    } else {
        message.style.color = "#ff6b6b";
        message.innerText = "Invalid username or password";
    }
}
