document.addEventListener('DOMContentLoaded', () => {

  // Glow Follow effect inside Form Container
  const formContainer = document.querySelector('.contact-form-container');
  const glowCircle = document.getElementById('form-glow');

  if (formContainer && glowCircle) {
    let ticking = false;
    formContainer.addEventListener('mousemove', (e) => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const rect = formContainer.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;

          glowCircle.style.left = `${x}px`;
          glowCircle.style.top = `${y}px`;
          ticking = false;
        });
        ticking = true;
      }
    });
  }

  // Live Form Validation
  const form = document.getElementById('booking-form');
  const nameInput = document.getElementById('name');
  const emailInput = document.getElementById('email');
  const phoneInput = document.getElementById('phone');
  
  if (form) {
    // Utility functions
    const checkRegex = (input, regex) => {
      if (!regex.test(input.value.trim())) {
        input.classList.add('error');
        return false;
      } else {
        input.classList.remove('error');
        return true;
      }
    };

    const validateName = () => {
      if (nameInput.value.trim().length <= 2) {
        nameInput.classList.add('error');
        return false;
      }
      nameInput.classList.remove('error');
      return true;
    };

    const validateEmail = () => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return checkRegex(emailInput, emailRegex);
    };

    const validatePhone = () => {
      const phoneRegex = /^[0-9\-\+\s\(\)]{8,20}$/; // Allows digits, dashes, plus, spaces, parenthesis
      return checkRegex(phoneInput, phoneRegex);
    };

    // Live Event Listeners
    nameInput.addEventListener('input', validateName);
    emailInput.addEventListener('input', validateEmail);
    phoneInput.addEventListener('input', validatePhone);

    // Form Submit handling
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const isNameValid = validateName();
      const isEmailValid = validateEmail();
      const isPhoneValid = validatePhone();

      // Only submit if all checks pass
      if (isNameValid && isEmailValid && isPhoneValid) { // Assume other HTML5 validations handled the rest
        
        // Success Animation
        form.classList.add('hidden-instant');
        
        const successMessage = document.getElementById('form-success');
        successMessage.classList.remove('hidden-instant');
        
        // Optional: send data to server here via fetch
      }
    });
  }
});
