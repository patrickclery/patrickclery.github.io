// Sign-up preview wizard. Reveals the wizard, checks the email, steps forward
// and back, preselects a plan from the page address, keeps the progress list
// and the live line in step, and moves focus to each new step's heading. It
// reads the page and writes the page; it keeps nothing, sends nothing and
// starts no timers.
(() => {
  const STEPS = ['Email', 'Plan', 'Discogs', 'Done'];
  const PLANS = ['free', 'collector', 'seller', 'dealer'];
  const noScript = document.getElementById('signup-noscript');
  const form = document.getElementById('signup-wizard');
  const progress = document.getElementById('signup-progress');
  const status = document.getElementById('signup-status');
  const chosen = document.getElementById('chosen-plan');
  const email = document.getElementById('email');
  const emailError = document.getElementById('email-error');
  if (!noScript || !form || !progress || !status || !email || !emailError) {
    return;
  }

  const panels = Array.from(form.querySelectorAll('.wizard-step'));
  const items = Array.from(progress.querySelectorAll('li'));
  let current = 1;

  const scrollBehavior = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth';

  const clearError = () => {
    emailError.hidden = true;
    email.removeAttribute('aria-invalid');
    email.setAttribute('aria-describedby', 'email-hint');
  };

  // The error is an alert. Its text is emptied and written again each time,
  // so a repeat is announced even when focus is already on the field.
  const errorText = emailError.textContent;
  const showError = () => {
    emailError.textContent = '';
    emailError.hidden = false;
    emailError.textContent = errorText;
    email.setAttribute('aria-invalid', 'true');
    email.setAttribute('aria-describedby', 'email-hint email-error');
    email.focus();
  };

  // The browser's own email rule, plus text on both sides of an "@".
  const emailOk = () => {
    const value = email.value.trim();
    const at = value.indexOf('@');
    return email.checkValidity() && at > 0 && at < value.length - 1;
  };

  const show = (n, moveFocus) => {
    current = n;
    for (const panel of panels) {
      panel.hidden = Number(panel.dataset.step) !== n;
    }
    for (const item of items) {
      const num = Number(item.dataset.progress);
      if (num === n) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
      item.dataset.state = num < n ? 'done' : num === n ? 'current' : 'todo';
    }
    status.textContent = `Step ${n} of ${STEPS.length}: ${STEPS[n - 1]}`;
    if (n === 4 && chosen) {
      const picked = form.querySelector('input[name="plan"]:checked');
      const name = picked?.parentElement?.querySelector('.radio-name');
      if (name) chosen.textContent = name.textContent;
    }
    if (!moveFocus) return;
    const panel = panels.find((p) => Number(p.dataset.step) === n);
    if (!panel) return;
    panel.querySelector('h2')?.focus();
    panel.scrollIntoView({ block: 'nearest', behavior: scrollBehavior() });
  };

  const next = () => {
    if (current === 1) {
      if (!emailOk()) {
        showError();
        return;
      }
      clearError();
    }
    show(current + 1, true);
  };

  // Editing the field withdraws the error at once, so a corrected address is
  // never shown as wrong. Continue checks the value again.
  email.addEventListener('input', clearError);

  form.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('[data-next]')) next();
    else if (target.closest('[data-back]')) show(current - 1, true);
    else if (target.closest('[data-restart]')) {
      form.reset();
      clearError();
      show(1, true);
    }
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (current === 1) next();
  });

  // ?plan= picks a radio only when it is one of the four known values. The
  // value is compared, never written into the page.
  const wanted = new URLSearchParams(window.location.search).get('plan');
  if (wanted !== null && PLANS.includes(wanted)) {
    for (const radio of form.querySelectorAll('input[name="plan"]')) {
      if (radio.value === wanted) radio.checked = true;
    }
  }

  noScript.hidden = true;
  form.hidden = false;
  progress.hidden = false;
  show(1, false);
})();
