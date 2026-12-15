function loginTeacher() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    let savedName = localStorage.getItem("teacherName");
    let savedEmail = localStorage.getItem("teacherEmail");
    let savedPassword = localStorage.getItem("teacherPassword");

    if (email == savedEmail && password == savedPassword) {
        alert("Login Successful! Welcome " + savedName);
    } else {
        alert("Invalid Email or Password!");
    }
}