// ===== DEMO CREDENTIALS =====
const VALID_EMAIL = 'admin@example.com';
const VALID_PASSWORD = '123456';

// ===== ELEMENTS =====
const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');
const toggleBtn = document.getElementById('togglePassword');
const rememberCheckbox = document.getElementById('remember');
const loginBtn = document.querySelector('.login-btn');

// ===== SHOW / HIDE PASSWORD =====
toggleBtn.addEventListener('click', () => {
  const isPassword = passwordInput.type === 'password';
  passwordInput.type = isPassword ? 'text' : 'password';
  toggleBtn.textContent = isPassword ? '🙈' : '👁';
});

// ===== VALIDATION HELPERS =====
function validateEmail(email) {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
}

function setError(input, errorEl, message) {
  input.classList.add('invalid');
  errorEl.textContent = message;
}

function clearError(input, errorEl) {
  input.classList.remove('invalid');
  errorEl.textContent = '';
}

// Live validation - clear errors on typing
emailInput.addEventListener('input', () => clearError(emailInput, emailError));
passwordInput.addEventListener('input', () => clearError(passwordInput, passwordError));

// ===== FORM SUBMIT =====
form.addEventListener('submit', e => {
  e.preventDefault();
  let isValid = true;

  const email = emailInput.value.trim();
  const password = passwordInput.value;

  // Email validation
  if (!email) {
    setError(emailInput, emailError, 'Email is required');
    isValid = false;
  } else if (!validateEmail(email)) {
    setError(emailInput, emailError, 'Please enter a valid email');
    isValid = false;
  }

  // Password validation
  if (!password) {
    setError(passwordInput, passwordError, 'Password is required');
    isValid = false;
  } else if (password.length < 6) {
    setError(passwordInput, passwordError, 'Password must be at least 6 characters');
    isValid = false;
  }

  if (!isValid) return;

  // Simulate login check
  loginBtn.disabled = true;
  loginBtn.textContent = 'Logging in...';

  setTimeout(() => {
    if (email === VALID_EMAIL && password === VALID_PASSWORD) {
      if (rememberCheckbox.checked) {
        localStorage.setItem('rememberedEmail', email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }
      showSuccess('✅ Login successful! Welcome back.');
    } else {
      setError(passwordInput, passwordError, 'Invalid email or password');
    }
    loginBtn.disabled = false;
    loginBtn.textContent = 'Login';
  }, 800);
});

// ===== SUCCESS MESSAGE =====
function showSuccess(message) {
  const existing = document.querySelector('.success-message');
  if (existing) existing.remove();

  const msg = document.createElement('div');
  msg.className = 'success-message';
  msg.textContent = message;
  form.appendChild(msg);

  setTimeout(() => msg.remove(), 3000);
}

// ===== LOAD REMEMBERED EMAIL =====
window.addEventListener('load', () => {
  const savedEmail = localStorage.getItem('rememberedEmail');
  if (savedEmail) {
    emailInput.value = savedEmail;
    rememberCheckbox.checked = true;
  }
});
