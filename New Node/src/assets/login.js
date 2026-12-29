const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", function(event) {

    event.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    const savedUser = JSON.parse(
        localStorage.getItem("registeredUser")
    )

    if(!savedUser) {
        alert("Please register first!")
        return
    }

    if(
        email === savedUser.email &&
        password === savedUser.password
    ) {
        alert("Login Successful!")
    } else {
        alert("Invalid Email or Password!")
    }
})

const togglePassword = document.getElementById("togglePassword")

togglePassword.addEventListener("click", function() {
    
    const password = document.getElementById("password")

    if(password.type === "password") {
        password.type = "text"
    }
    else {
        password.type = "password"
    }
})