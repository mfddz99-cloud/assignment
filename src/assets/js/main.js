(function () {
  function initMenu() {
    var toggle = document.querySelector('[data-menu-toggle]');
    var menu = document.querySelector('[data-menu]');

    if (!toggle || !menu) {
      return;
    }

    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      menu.classList.toggle('hidden');
    });
  }

  function initContactValidation() {
    var form = document.getElementById('contact-form');
    var status = document.getElementById('form-status');

    if (!form || !status) {
      return;
    }

    form.addEventListener('submit', function (event) {
      var email = form.querySelector('input[name="email"]');
      var message = form.querySelector('textarea[name="message"]');
      var valid = true;

      status.textContent = '';

      if (!email || !email.value.includes('@')) {
        valid = false;
        status.textContent = 'Please enter a valid email address.';
      }

      if (valid && (!message || message.value.trim().length < 20)) {
        valid = false;
        status.textContent = 'Message must be at least 20 characters.';
      }

      if (!valid) {
        event.preventDefault();
        status.className = 'mt-3 text-sm text-red-700';
        return;
      }

      status.className = 'mt-3 text-sm text-teal-800';
      status.textContent = 'Submitting your message...';
    });
  }

  function initYear() {
    var yearTarget = document.querySelector('[data-year]');
    if (yearTarget) {
      yearTarget.textContent = String(new Date().getFullYear());
    }
  }

  // Replace this with your real GA4 ID before launch.
  window.ANALYTICS_ID = window.ANALYTICS_ID || 'G-XXXXXXXXXX';

  initMenu();
  initContactValidation();
  initYear();
})();
