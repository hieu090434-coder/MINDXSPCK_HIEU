document.addEventListener('DOMContentLoaded', () => {
  // --- Tab Switching Logic ---
  const tabs = document.querySelectorAll('.auth-tab');
  const formContainers = document.querySelectorAll('.form-container');

  window.switchAuthTab = (tabName) => {
    // Update tabs active state
    tabs.forEach(tab => {
      if (tab.getAttribute('data-tab') === tabName) {
        tab.classList.add('active');
      } else {
        tab.classList.remove('active');
      }
    });

    // Update form visibility
    formContainers.forEach(container => {
      if (container.id === `${tabName}FormContainer`) {
        container.classList.add('active');
      } else {
        container.classList.remove('active');
      }
    });

    // Update navigation links active states if they exist on this page
    const navLoginLink = document.getElementById('navLoginLink');
    const navRegisterLink = document.getElementById('navRegisterLink');
    if (navLoginLink && navRegisterLink) {
      if (tabName === 'login') {
        navLoginLink.classList.add('active');
        navRegisterLink.classList.remove('active');
      } else {
        navLoginLink.classList.remove('active');
        navRegisterLink.classList.add('active');
      }
    }

    // Update URL hash without jumping page
    history.pushState(null, null, `#${tabName}`);
  };

  // Add event listeners to tabs
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const tabName = tab.getAttribute('data-tab');
      switchAuthTab(tabName);
    });
  });

  // Check URL Hash or Query on Load
  const initFromURL = () => {
    const hash = window.location.hash.replace('#', '');
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');

    if (hash === 'register' || tabParam === 'register') {
      switchAuthTab('register');
    } else {
      switchAuthTab('login');
    }
  };

  initFromURL();

  // Listen to hash change event (e.g. clicking header links on the same page)
  window.addEventListener('hashchange', initFromURL);


  // --- Form Validation Logic ---
  const showError = (inputEl, message) => {
    inputEl.classList.add('error');
    const errorEl = inputEl.nextElementSibling;
    if (errorEl && errorEl.classList.contains('error-message')) {
      errorEl.textContent = message;
      errorEl.style.display = 'block';
    }
  };

  const clearError = (inputEl) => {
    inputEl.classList.remove('error');
    const errorEl = inputEl.nextElementSibling;
    if (errorEl && errorEl.classList.contains('error-message')) {
      errorEl.style.display = 'none';
      errorEl.textContent = '';
    }
  };

  // Bind input listeners to clear error on type
  const inputs = document.querySelectorAll('.input-control');
  inputs.forEach(input => {
    input.addEventListener('input', () => {
      clearError(input);
    });
  });

  // 1. Login Form Validation
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      let isValid = true;
      const usernameInput = document.getElementById('username');
      const passwordInput = document.getElementById('loginPassword');

      // Check username
      if (!usernameInput.value.trim()) {
        showError(usernameInput, 'Tài khoản không được để trống.');
        isValid = false;
      } else {
        clearError(usernameInput);
      }

      // Check password
      if (!passwordInput.value.trim()) {
        showError(passwordInput, 'Mật khẩu không được để trống.');
        isValid = false;
      } else {
        clearError(passwordInput);
      }

      if (!isValid) {
        e.preventDefault();
      } else {
        e.preventDefault();
        alert('Đăng nhập thành công! (Bản Demo)');
        loginForm.reset();
      }
    });
  }

  // 2. Register Form Validation
  const registerForm = document.getElementById('registerForm');
  if (registerForm) {
    const passwordInput = document.getElementById('registerPassword');
    const confirmPasswordInput = document.getElementById('confirmPassword');

    // Immediate real-time validation on typing confirm password
    const checkPasswordsMatch = () => {
      if (confirmPasswordInput.value && passwordInput.value !== confirmPasswordInput.value) {
        showError(confirmPasswordInput, 'Mật khẩu nhập lại không khớp.');
        return false;
      } else {
        clearError(confirmPasswordInput);
        return true;
      }
    };

    confirmPasswordInput.addEventListener('keyup', checkPasswordsMatch);
    passwordInput.addEventListener('keyup', () => {
      if (confirmPasswordInput.value) {
        checkPasswordsMatch();
      }
    });

    registerForm.addEventListener('submit', (e) => {
      let isValid = true;
      const fullNameInput = document.getElementById('fullName');
      const emailInput = document.getElementById('email');

      // Check Full Name
      if (!fullNameInput.value.trim()) {
        showError(fullNameInput, 'Họ và tên không được để trống.');
        isValid = false;
      } else {
        clearError(fullNameInput);
      }

      // Check Email
      if (!emailInput.value.trim()) {
        showError(emailInput, 'Email không được để trống.');
        isValid = false;
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
        showError(emailInput, 'Email không đúng định dạng.');
        isValid = false;
      } else {
        clearError(emailInput);
      }

      // Check Password
      if (!passwordInput.value.trim()) {
        showError(passwordInput, 'Mật khẩu không được để trống.');
        isValid = false;
      } else if (passwordInput.value.length < 6) {
        showError(passwordInput, 'Mật khẩu phải chứa ít nhất 6 ký tự.');
        isValid = false;
      } else {
        clearError(passwordInput);
      }

      // Check Confirm Password
      if (!confirmPasswordInput.value.trim()) {
        showError(confirmPasswordInput, 'Vui lòng nhập lại mật khẩu.');
        isValid = false;
      } else if (!checkPasswordsMatch()) {
        isValid = false;
      }

      if (!isValid) {
        e.preventDefault();
      } else {
        e.preventDefault();
        alert('Đăng ký tài khoản thành công! (Bản Demo)');
        registerForm.reset();
      }
    });
  }
});
