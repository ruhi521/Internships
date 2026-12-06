const form =
    document.getElementById("contactForm");

const successMessage =
    document.getElementById("successMessage");

form.addEventListener("submit", function(e){

    e.preventDefault();

    successMessage.textContent =
        "Message sent successfully!";

    form.reset();
});