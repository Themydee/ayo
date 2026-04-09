// Wait for page to load
document.addEventListener("DOMContentLoaded", function () {

  // Create Print Button
  const printBtn = document.createElement("button");
  printBtn.innerText = "Download CV";
  printBtn.classList.add("print-btn");

  document.body.prepend(printBtn);

  // Print Function
  printBtn.addEventListener("click", function () {
    window.print();
  });


  // Copy Email to Clipboard
  const email = document.querySelector(".contact p");

  if (email) {
    email.style.cursor = "pointer";

    email.addEventListener("click", function () {
      const emailText = "akanoayomipo@gmail.com";

      navigator.clipboard.writeText(emailText);

      alert("Email copied to clipboard!");
    });
  }


  // Fade in animation
  const sections = document.querySelectorAll("h2, .job, .skills");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = "1";
          entry.target.style.transform = "translateY(0)";
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  sections.forEach((section) => {
    section.style.opacity = "0";
    section.style.transform = "translateY(20px)";
    section.style.transition = "0.6s ease";

    observer.observe(section);
  });

});