// MODAL LOGIC 
const modal = document.getElementById("contactModal");
const contactBtn = document.querySelector(".contact-btn");
const closeBtn = document.querySelector(".close-modal");
const contactForm = document.getElementById("contactForm");

// Open Modal
contactBtn.addEventListener("click", () => {
  modal.style.display = "block";
  document.body.style.overflow = "hidden"; // Stops main page scroll
});

// Close Modal
closeBtn.addEventListener("click", () => {
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});

// Close if user clicks outside the box
window.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.style.display = "none";
    document.body.style.overflow = "auto";
  }
});

//  FORM SUBMISSION 
contactForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Stop page reload
  
  const name = document.getElementById("userName").value;
  
  // Show confirmation
  alert(`Thank you, ${name}! Your request has been sent to Xoom.`);
  
  // Reset and Close
  contactForm.reset();
  modal.style.display = "none";
  document.body.style.overflow = "auto";
});