// Handle Contact Form Submission
function handleForm(event) {
    event.preventDefault(); // Prevent page reload
    
    // In a real app, you would send data to a server here.
    // For this assignment, we just show a success message.
    alert("Thank you for your inquiry! One of our agents will contact you shortly.");
    
    // Reset the form fields
    event.target.reset();
}