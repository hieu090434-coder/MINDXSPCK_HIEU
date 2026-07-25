document.addEventListener('DOMContentLoaded', () => {
  // --- Sliding Overlay Logic ---
  const signUpButton = document.getElementById('signUpBtn');
  const signInButton = document.getElementById('signInBtn');
  const container = document.getElementById('authSlidingContainer');

  if (signUpButton && signInButton && container) {
    signUpButton.addEventListener('click', () => {
      container.classList.add('right-panel-active');
    });

    signInButton.addEventListener('click', () => {
      container.classList.remove('right-panel-active');
    });
  }

  // Check URL Hash or Query on Load to set initial state
  const initFromURL = () => {
    const hash = window.location.hash.replace('#', '');
    const params = new URLSearchParams(window.location.search);
    const tabParam = params.get('tab');

    if (container) {
      if (hash === 'register' || tabParam === 'register') {
        container.classList.add('right-panel-active');
      } else {
        container.classList.remove('right-panel-active');
      }
    }
  };

  initFromURL();

  // Listen to hash change event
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
        
        // LocalStorage Login Logic
        const users = JSON.parse(localStorage.getItem('users')) || [];
        const foundUser = users.find(u => u.email === usernameInput.value || u.username === usernameInput.value);
        
        if (foundUser && foundUser.password === passwordInput.value) {
          // Login success
          localStorage.setItem('currentUser', JSON.stringify({
            fullName: foundUser.fullName,
            email: foundUser.email
          }));
          
          if (window.showToast) {
            window.showToast(`Chào mừng ${foundUser.fullName} trở lại!`, 'success');
          }
          loginForm.reset();
          
          // Redirect to home page after a short delay
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1000);
        } else {
          // Login failed
          showError(passwordInput, 'Tài khoản hoặc mật khẩu không chính xác.');
        }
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
        
        // LocalStorage Register Logic
        const users = JSON.parse(localStorage.getItem('users')) || [];
        
        // Check if email already exists
        const userExists = users.some(u => u.email === emailInput.value);
        if (userExists) {
          showError(emailInput, 'Email này đã được đăng ký.');
          return;
        }
        
        // Create new user
        const newUser = {
          fullName: fullNameInput.value.trim(),
          email: emailInput.value.trim(),
          username: emailInput.value.trim().split('@')[0], // simple username from email
          password: passwordInput.value
        };
        
        users.push(newUser);
        localStorage.setItem('users', JSON.stringify(users));
        
        if (window.showToast) {
          window.showToast('Đăng ký tài khoản thành công! Vui lòng đăng nhập.', 'success');
        }
        registerForm.reset();
        
        // Slide back to login panel
        setTimeout(() => {
          container.classList.remove('right-panel-active');
        }, 1000);
      }
    });
  }
});
