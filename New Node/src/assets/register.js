const registerForm = document.getElementById("registerForm")

registerForm.addEventListener("submit", function(event) {

    event.preventDefault()

    const name = document.getElementById("name").value
    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if(name === "" || email === "" || password === "") {
        alert("Please fill all fields")
        return
    }

    const user = {
        name: name,
        email: email,
        password: password
    }

    localStorage.setItem("registeredUser", JSON.stringify(user))

    alert("Registration Successfull")

    window.location.href = "/login"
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