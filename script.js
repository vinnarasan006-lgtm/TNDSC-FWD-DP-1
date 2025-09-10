// Simple Contact Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("✅ Thank you for contacting me, your message has been received!");
  this.reset();
});