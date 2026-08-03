function validateForm() {
    console.log("Validate function triggered!"); // Check F12 Console to see if this appears

    var nameField = document.getElementById("name").value.trim();
    var emailField = document.getElementById("email").value.trim();
    var passwordField = document.getElementById("password").value.trim();

    // Check if ANY field is empty
    if (nameField === "" || emailField === "" || passwordField === "") {
        alert("Please fill the form");
        return false;
    }

    // Email format validation
    var emailpattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailpattern.test(emailField)) {
        alert("Invalid email address");
        return false;
    }

    // Password length validation
    if (passwordField.length < 6) {
        alert("Password must be at least 6 characters");
        return false;
    }

    alert("Form submitted Successfully!");
    return true;
}
