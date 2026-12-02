const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");

if (menuButton && nav) {
  menuButton.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.textContent = open ? "×" : "☰";
  });

  nav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("open");
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.textContent = "☰";
    });
  });
}

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

const form = document.getElementById("consultationForm");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const subject = encodeURIComponent("Grace Creation - Free Consultation Request");
    const body = encodeURIComponent(
`Hello Grace Creation,

I'd like to request a free consultation.

Name: ${data.get("name")}
Email: ${data.get("email")}
Business: ${data.get("business") || "Not provided"}
Interested in: ${data.get("service")}

What I'd like help with:
${data.get("message") || "I'd like to discuss my business support needs."}

Thank you.`
    );

    const status = document.getElementById("formStatus");
    if (status) {
      status.textContent = "Your email app is opening with your consultation request. Please send the prepared email to complete your inquiry.";
    }

    window.location.href = `mailto:support@gracecreation.org?subject=${subject}&body=${body}`;
  });
}