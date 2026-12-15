let form = document.getElementById("loginForm");
let show = document.getElementById("show");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;

    let students = JSON.parse(localStorage.getItem("students")) || [];

    show.style.display = "block";

    // Look for a student with the same email and password
    for (let i = 0; i < students.length; i++) {
        if (students[i].email === email && students[i].password === password) {
            show.className = "alert alert-success";
            show.textContent = "Login Successful! Welcome " + students[i].name;
            form.reset();
            window.location.href = "Home.html";
            return;
        }
    }

    show.className = "alert alert-danger";
    show.textContent = "Invalid Email or Password!";
});