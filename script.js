document.getElementById('signup-form').addEventListener('submit', function(event) {
    event.preventDefault();

    const emailInput = document.getElementById('email');
    const email = emailInput.value;

    if (email) {
        // Here you would typically send the email to a backend server.
        // For now, we'll just show a success message to the user.
        alert("Thank you! We'll notify you when SYNAP launches.");
        console.log("Registered Email:", email); // Log the email for now
        
        // Optional: clear the input field
        emailInput.value = '';
    } else {
        alert("Please enter a valid email address.");
    }
});