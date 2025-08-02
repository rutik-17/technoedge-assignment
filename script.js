document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Validate all required fields
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const mobile = form.mobile.value.trim();
    const state = form.state.value;
    const gender = form.querySelector('input[name="gender"]:checked');
    const message = form.message.value.trim();
    const captcha = form.captcha.value.trim();

    if (!name || !email || !mobile || !state || !gender || !message || !captcha) {
      alert("Please fill all fields.");
      return;
    }

    // Simple captcha validation (7 + 9 = 16)
    if (captcha !== "16") {
      alert("Invalid captcha answer. Please try again.");
      return;
    }

    // If validation passes, submit the form using AJAX
    const formData = new FormData(form);

    fetch("submit.php", {
      method: "POST",
      body: formData
    })
      .then((response) => response.text())
      .then((data) => {
        if (data === "success") {
          alert("Form submitted successfully.");
          form.reset(); // Clear the form
        } else {
          alert("Error: " + data);
        }
      })
      .catch((error) => {
        console.error("Error:", error);
        alert("Something went wrong. Please try again later.");
      });
  });
});
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// download sample
function downloadSample() {
  return alert("Your Sample Report Was Downloaded.")
}
// ask
function askExpert(){
  return alert("Our Experts Will Contact You Soon.")
}
// request 
function request(){
  return alert("Your Customization Request Is Accepted.")
}
// buy 
function buy(){
  return alert("Payment Successful ! Thank You.")
}
function process(){
  return alert("Request Accepted ! Downloading Started")
}