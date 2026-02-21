/* =====================================
   Carter Realty Group Script
   Lead Capture Behavior
   ===================================== */


/* Smooth Scroll Navigation */
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function (e) {
        e.preventDefault();

        const target = document.querySelector(this.getAttribute('href'));

        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});


/* Lead Form Handling */
const leadForm = document.getElementById("lead-form");

if (leadForm) {

    leadForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const inputs = leadForm.querySelectorAll("input, select");
        let valid = true;

        inputs.forEach(input => {
            if (input.value.trim() === "") {
                valid = false;
            }
        });

        if (!valid) {
            alert("Please complete all required fields so we can contact you.");
            return;
        }

        const name = leadForm.querySelector('input[type="text"]').value;
        const button = leadForm.querySelector("button");

        /* Simulate sending */
        button.innerText = "Submitting Inquiry...";
        button.disabled = true;

        setTimeout(() => {

            leadForm.innerHTML = `
        <div style="
          background:#eef2f7;
          padding:30px;
          border-radius:12px;
          box-shadow:0 6px 18px rgba(0,0,0,0.12);
        ">
          <h2>Thank You!</h2>
          <p><strong>${name}</strong>, your request has been received.</p>
          <p>A real estate agent will contact you shortly.</p>
          <p style="margin-top:10px;">📞 Most clients receive a call within 24 hours.</p>
        </div>
      `;

        }, 1400);

    });

}


/* Navbar Shadow on Scroll */
const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = "0 6px 20px rgba(0,0,0,0.18)";
    } else {
        navbar.style.boxShadow = "0 2px 12px rgba(0,0,0,0.08)";
    }
});