// Get saved students, or start with an empty list
let students = JSON.parse(localStorage.getItem("students")) || [];

let form = document.getElementById("registerForm");
let show = document.getElementById("show");

form.addEventListener("submit", function (event) {
    event.preventDefault();

    let studName = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim().toLowerCase();
    let password = document.getElementById("password").value;
    let conPassword = document.getElementById("confirm-password").value;

    show.style.display = "block";

    if (studName.length < 2) {
        show.className = "alert alert-danger";
        show.textContent = "Name must contain at least 2 characters!";
        return;
    }

    if (password !== conPassword) {
        show.className = "alert alert-danger";
        show.textContent = "Passwords do not match!";
        return;
    }

    // Check if the email is already registered
    for (let i = 0; i < students.length; i++) {
        if (students[i].email === email) {
            show.className = "alert alert-danger";
            show.textContent = "This email is already registered!";
            return;
        }
    }

    students.push({
        name: studName,
        email: email,
        password: password
    });

    localStorage.setItem("students", JSON.stringify(students));

    show.className = "alert alert-success";
    show.textContent = "Student Registered Successfully!";

    form.reset();
});