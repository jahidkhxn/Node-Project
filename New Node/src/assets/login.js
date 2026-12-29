const loginForm = document.getElementById("loginForm")

loginForm.addEventListener("submit", function(event) {

    event.preventDefault()

    const email = document.getElementById("email").value
    const password = document.getElementById("password").value

    if(email === "" || password === "") {
        alert("Please fill all fields")
    }
    else{
        alert("Login form submitted successfully!")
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