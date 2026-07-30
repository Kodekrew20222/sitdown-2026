 document.addEventListener("DOMContentLoaded", function () {
      const contactForm = document.getElementById("contactForm");

      contactForm.addEventListener("submit", function (e) {
        e.preventDefault(); // Prevents page reload

        // Grab values
        const name = document.getElementById("name").value;

        // Simple success state for UX
        const btn = document.querySelector(".submit-btn");
        const originalText = btn.innerHTML;

        btn.innerHTML = "SENT SUCCESSFULLY";
        btn.style.backgroundColor = "#4caf50"; // Green success color

        // Reset form and button after 3 seconds
        setTimeout(() => {
          contactForm.reset();
          btn.innerHTML = originalText;
          btn.style.backgroundColor = "#222222";
        }, 3000);
      });
    });
  
    const WEB_APP_URL = "https://script.google.com/macros/s/AKfycbz3W5euXpbf_EFenbOGHZlP5aQ_U8vaU9aZ0EfcuXXbDyIp9HclzGWJMmBNvJEqgiZ0xA/exec";

const form = document.getElementById("contactForm");
const submitBtn = form.querySelector("button[type='submit']");

form.addEventListener("submit", async function (e) {

    e.preventDefault();

    submitBtn.disabled = true;

    submitBtn.innerHTML = `
    <span class="spinner-border spinner-border-sm me-2"></span>
    Sending...
    `;

    const formData = new FormData(form);

    const body = new URLSearchParams();

    formData.forEach((value, key) => {
        body.append(key, value);
    });

    try {

        const response = await fetch(WEB_APP_URL, {

            method: "POST",
            body

        });

        const result = await response.json();

        if (result.status === "success") {

    alert("✅ Thank you! Your enquiry has been submitted successfully.");

    form.reset();

    resetButton();

} else {

    alert("❌ Submission failed. Please try again.");

    resetButton();

}

    } catch (error) {

        console.error(error);

        alert("Something went wrong!");

        resetButton();

    }

});

function resetButton() {
    submitBtn.disabled = false;
    submitBtn.innerHTML = "Send Message";
}
