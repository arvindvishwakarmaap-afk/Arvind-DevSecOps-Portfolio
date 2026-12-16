
// CONTACT FORM FUNCTIONALITY

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function(event) {

    // Stop default form submission
    event.preventDefault();

    // Get user input values
    const name = document.getElementById("contactName").value;
    const email = document.getElementById("contactEmail").value;
    const message = document.getElementById("contactMessage").value;

    // Email recipient - replace with your actual email
    const receiver = "arvind.vishwakarmaap@gmail.com";

    // Create email subject and body
    const subject = encodeURIComponent("Portfolio Contact - " + name);

    const body = encodeURIComponent(
        "Name: " + name +
        "\nEmail: " + email +
        "\n\nMessage:\n" + message
    );

    // Create email link
    const mailtoLink =
        "mailto:" + receiver +
        "?subject=" + subject +
        "&body=" + body;

    // Open email application
    window.location.href = mailtoLink;

    // Display status
    document.getElementById("formStatus").textContent =
        "Your email application is opening. Please send the message there.";

});
