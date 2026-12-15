function registerTeacher() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let conPassword = document.getElementById("confirm-password").value;

    if (password != conPassword) {
        alert("Passwords do not match!");
    } else {
        localStorage.setItem("teacherName", name);
        localStorage.setItem("teacherEmail", email);
        localStorage.setItem("teacherPassword", password);

        alert("Teacher Registered Successfully!");
        window.location.href = "teacher-login.html";
    }
}