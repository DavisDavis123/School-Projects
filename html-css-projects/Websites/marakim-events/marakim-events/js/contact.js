// ===================================================
// Contact form — opens the visitor's email app with
// their message pre-filled (mailto:, no backend needed).
// ===================================================

(function () {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const eventType = document.getElementById('eventType').value;
    const message = document.getElementById('message').value.trim();

    const lines = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Event Type: ${eventType || 'Not specified'}`,
      ``,
      `Message:`,
      message
    ];

    const subject = encodeURIComponent(`Website enquiry from ${name}`);
    const body = encodeURIComponent(lines.join('\n'));
    window.location.href = `mailto:hello@marakimevents.co.za?subject=${subject}&body=${body}`;
  });
})();
