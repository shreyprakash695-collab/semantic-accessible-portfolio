/**
 * Accessible Contact Form Validation and Focus Management
 * Conforms to WCAG 2.2 Criteria 3.3.1 (Error Identification),
 * 3.3.2 (Labels or Instructions), and 3.3.3 (Error Suggestion).
 */

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contact-form');
  const statusBanner = document.getElementById('form-status');
  
  if (!form || !statusBanner) return;

  const fields = {
    name: {
      input: document.getElementById('contact-name'),
      error: document.getElementById('name-error'),
      validate: (val) => val.trim().length >= 2,
      errorMsg: 'Please enter your full name (at least 2 characters).'
    },
    email: {
      input: document.getElementById('contact-email'),
      error: document.getElementById('email-error'),
      validate: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim()),
      errorMsg: 'Please enter a valid email address (e.g. name@example.com).'
    },
    inquiry: {
      input: document.getElementById('inquiry-type'),
      error: document.getElementById('inquiry-error'),
      validate: (val) => val.trim() !== '',
      errorMsg: 'Please select an inquiry topic from the dropdown.'
    },
    message: {
      input: document.getElementById('contact-message'),
      error: document.getElementById('message-error'),
      validate: (val) => val.trim().length >= 10,
      errorMsg: 'Please enter a project message of at least 10 characters.'
    }
  };

  /**
   * Validate a single field
   * @param {Object} fieldObj 
   * @returns {boolean}
   */
  function validateField(fieldObj) {
    if (!fieldObj.input) return true;
    const isValid = fieldObj.validate(fieldObj.input.value);

    if (!isValid) {
      fieldObj.input.setAttribute('aria-invalid', 'true');
      if (fieldObj.error) {
        fieldObj.error.classList.add('active');
      }
      return false;
    } else {
      fieldObj.input.removeAttribute('aria-invalid');
      if (fieldObj.error) {
        fieldObj.error.classList.remove('active');
      }
      return true;
    }
  }

  // Real-time error removal on input/blur
  Object.values(fields).forEach(fieldObj => {
    if (!fieldObj.input) return;

    fieldObj.input.addEventListener('input', () => {
      if (fieldObj.input.getAttribute('aria-invalid') === 'true') {
        validateField(fieldObj);
      }
    });

    fieldObj.input.addEventListener('blur', () => {
      // Validate on blur if user entered something
      if (fieldObj.input.value.trim().length > 0) {
        validateField(fieldObj);
      }
    });
  });

  // Handle Form Submission
  form.addEventListener('submit', (e) => {
    e.preventDefault();

    let firstInvalidField = null;
    let errorCount = 0;

    Object.values(fields).forEach(fieldObj => {
      const isValid = validateField(fieldObj);
      if (!isValid) {
        errorCount++;
        if (!firstInvalidField) {
          firstInvalidField = fieldObj.input;
        }
      }
    });

    if (errorCount > 0) {
      // Form has errors -> announce in live region and shift focus
      statusBanner.className = 'status-banner status-error';
      statusBanner.textContent = `Form submission incomplete. Please fix the ${errorCount} error${errorCount > 1 ? 's' : ''} highlighted below.`;
      statusBanner.setAttribute('tabindex', '-1');

      if (firstInvalidField) {
        firstInvalidField.focus();
      }
    } else {
      // Form is valid -> Simulate successful submission
      const senderName = fields.name.input.value.trim();
      statusBanner.className = 'status-banner status-success';
      statusBanner.textContent = `Thank you, ${senderName}! Your message was successfully received. Alex will respond within 24 business hours.`;
      statusBanner.setAttribute('tabindex', '-1');
      statusBanner.focus();

      // Reset form controls
      form.reset();
      Object.values(fields).forEach(fieldObj => {
        fieldObj.input.removeAttribute('aria-invalid');
        if (fieldObj.error) {
          fieldObj.error.classList.remove('active');
        }
      });
    }
  });

  // Handle Reset Button
  form.addEventListener('reset', () => {
    statusBanner.className = 'status-banner';
    statusBanner.textContent = '';
    statusBanner.removeAttribute('tabindex');

    Object.values(fields).forEach(fieldObj => {
      fieldObj.input.removeAttribute('aria-invalid');
      if (fieldObj.error) {
        fieldObj.error.classList.remove('active');
      }
    });
  });
});
