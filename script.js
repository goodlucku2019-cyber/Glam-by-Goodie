
// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a link
document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Automatically display the current year
document.getElementById("year").textContent = new Date().getFullYear();

// Prevent customers from selecting a past appointment date
const dateInput = document.getElementById("date");
const today = new Date();
const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;

// Appointment booking
const bookingForm = document.getElementById("bookingForm");
const formMessage = document.getElementById("formMessage");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("fullName").value.trim();
  const phone = document.getElementById("phone").value.trim();
  const email = document.getElementById("email").value.trim();
  const service = document.getElementById("service").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message").value.trim();

  if (!name || !phone || !email || !service || !date || !time) {
    formMessage.textContent = "Please complete all required fields.";
    return;
  }

  if (date < localToday) {
    formMessage.textContent = "Please choose today or a future date.";
    return;
  }

  const bookingDetails =
    "Hello Glam by Goodie! I would like to book an appointment.\n\n" +
    "Name: " + name + "\n" +
    "Phone: " + phone + "\n" +
    "Email: " + email + "\n" +
    "Service: " + service + "\n" +
    "Preferred Date: " + date + "\n" +
    "Preferred Time: " + time + "\n" +
    "Additional Information: " + (message || "None") + "\n\n" +
    "Please let me know if this appointment is available. Thank you!";

  const whatsappNumber = "2348131525128";
  const whatsappURL =
    "https://wa.me/" + whatsappNumber +
    "?text=" + encodeURIComponent(bookingDetails);

  formMessage.textContent = "Opening WhatsApp to send your booking request...";

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});
