// Progressive enhancement for contact form
// Handles form submission with fetch API fallback

(function () {
  const form = document.querySelector('.contact-form');
  if (!form) return;

  const submitBtn = form.querySelector('.form-submit');
  const btnText = submitBtn?.querySelector('.btn-text');
  const btnLoading = submitBtn?.querySelector('.btn-loading');
  const successMessage = form.parentElement?.querySelector('.form-success');

  // Check if Netlify Forms is available
  const isNetlify = window.netlifyForms !== undefined;

  if (isNetlify) {
    // Netlify Forms handles submission automatically
    return;
  }

  form.addEventListener('submit', async e => {
    e.preventDefault();

    // Validate required fields
    const requiredFields = form.querySelectorAll('[required]');
    let isValid = true;

    requiredFields.forEach(input => {
      if (!input.value.trim()) {
        input.setAttribute('aria-invalid', 'true');
        const errorEl = document.getElementById(`${input.id}-error`);
        if (errorEl) errorEl.textContent = 'This field is required';
        isValid = false;
      } else if (input.type === 'email') {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(input.value.trim())) {
          input.setAttribute('aria-invalid', 'true');
          const errorEl = document.getElementById(`${input.id}-error`);
          if (errorEl) errorEl.textContent = 'Please enter a valid email address';
          isValid = false;
        }
      }
    });

    if (!isValid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      firstInvalid?.focus();
      return;
    }

    // Show loading state
    if (submitBtn && btnText && btnLoading) {
      submitBtn.disabled = true;
      btnText.hidden = true;
      btnLoading.hidden = false;
    }

    try {
      // Collect form data
      const formData = new FormData(form);
      const data = Object.fromEntries(formData.entries());

      // Submit to Netlify Forms endpoint
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams(data).toString(),
      });

      if (response.ok) {
        // Show success message
        form.hidden = true;
        if (successMessage) successMessage.hidden = false;
        successMessage?.focus();
      } else {
        throw new Error('Submission failed');
      }
    } catch (error) {
      console.error('Form submission error:', error);
      // Show error state
      if (submitBtn && btnText && btnLoading) {
        submitBtn.disabled = false;
        btnText.hidden = false;
        btnLoading.hidden = true;
      }
      alert('Something went wrong. Please email us directly at hello@abinfotechsolutions.com');
    }
  });
})();
