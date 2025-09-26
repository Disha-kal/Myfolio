// import emailjs from '@emailjs/browser';

// Contact.js
const form = document.getElementById("contactForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  emailjs.sendForm(
    "service_jyqja8w",     // replace with your service ID
    "template_0g63c35",    // replace with your template ID
    form                   // pass the form element
  ).then(
    () => {
      document.getElementById("successMsg").style.display = "block";
      form.reset();
    },
    (error) => {
      console.log("FAILED...", error);
      alert("Failed to send message. Try again later.");
    }
  );
});
