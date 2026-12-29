const registerForm = document.getElementById("registerForm")

registerForm.addEventListener("submit", function(event) {

    event.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if(name === "" || email === "" || password === "") {
        alert("Please fill all fields")
    }
    else {
        alert("Registration successfull")
    }
})

const togglePassword = document.getElementById("togglePassword")

togglePassword.addEventListener("click", function() {
    
    const password = document.getElementById("password")

    if(password.type === "password") {
        password.type = "text";
    }
    else {
        password.type = "password"
    }
})