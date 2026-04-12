function login() {
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    fetch("http://localhost:3000/auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password })
    })
    .then(res => res.json())
    .then(data => {
        console.log("LOGIN RESPONSE:", data);

        if (!data.token) {
            alert("Login failed");
            return;
        }

        localStorage.setItem("token", data.token);

        if (data.role === "ADMIN") {
            window.location.href = "admin.html";
        } else {
            window.location.href = "employee.html";
        }
    })
    .catch(err => console.error(err));
}
function register() {
    const username = document.getElementById("regUsername").value;
    const password = document.getElementById("regPassword").value;
    const role = document.getElementById("role").value;

    fetch("http://localhost:3000/auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ username, password, role })
    })
    .then(res => res.json())
    .then(data => {
        console.log("REGISTER RESPONSE:", data);
        alert("Registered successfully!");
    })
    .catch(err => console.error(err));
}