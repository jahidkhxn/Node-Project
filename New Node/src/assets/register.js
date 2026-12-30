const registerForm = document.getElementById("registerForm")

registerForm.addEventListener("submit", function(event) {
    const name = document.getElementById("name").value.trim()
    const email = document.getElementById("email").value.trim()
    const password = document.getElementById("password").value

    if (name === "" || email === "" || password === "") {
        event.preventDefault()   
        alert("Please fill all fields")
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