const $ = (id) => document.getElementById(id);
const submit = $('submit');

$('terms').addEventListener('change', () => {
  if ($('terms').checked) submit.disabled = false;
});

function setError(field, message) {
  const el = document.querySelector(`.error[data-for="${field}"]`);
  el.textContent = message;
  el.classList.toggle('active', Boolean(message));
  return Boolean(message);
}

$('signup').addEventListener('submit', (e) => {
  e.preventDefault();
  let invalid = false;
  invalid = setError('name', $('name').value.trim() ? '' : 'Please enter your name') || invalid;
  invalid = setError('email',
    !$('email').value ? 'Please enter your email'
    : /^\S+@\S+\.\S+$/.test($('email').value) ? '' : 'Please enter a valid email') || invalid;
  invalid = setError('password',
    !$('password').value ? 'Please choose a password'
    : $('password').value.length < 8 ? 'Password must be at least 8 characters' : '') || invalid;
  invalid = setError('confirm',
    $('password').value && $('password').value.toLowerCase() !== $('confirm').value.toLowerCase()
      ? 'Passwords do not match' : '') || invalid;
  if (invalid) return;
  $('success').textContent = `Account created for ${$('name').value.trim()}`;
  $('success').hidden = false;
  location.hash = '#done';
});
