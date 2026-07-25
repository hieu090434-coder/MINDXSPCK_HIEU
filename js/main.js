// --- Toast Notification Logic ---
window.showToast = (message, type = 'success') => {
  const toastContainer = document.getElementById('toastContainer');
  if (!toastContainer) return;

  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
  
  toast.innerHTML = `
    <div class="toast-icon">${icon}</div>
    <div class="toast-message">${message}</div>
    <button class="toast-close">&times;</button>
  `;
  
  toastContainer.appendChild(toast);
  
  // Trigger reflow for animation
  setTimeout(() => toast.classList.add('show'), 10);
  
  // Close button logic
  const closeBtn = toast.querySelector('.toast-close');
  closeBtn.addEventListener('click', () => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 300);
  });
  
  // Auto remove after 3s
  setTimeout(() => {
    if (toast.parentElement) {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 300);
    }
  }, 3000);
};

document.addEventListener('DOMContentLoaded', () => {
  // --- Theme Toggle Logic ---
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;
  
  const currentTheme = localStorage.getItem('minh_hieu_theme') || 'light';
  if (currentTheme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeIcon) themeIcon.textContent = '☀️';
  }
  
  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('minh_hieu_theme', 'light');
        if (themeIcon) themeIcon.textContent = '🌙';
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('minh_hieu_theme', 'dark');
        if (themeIcon) themeIcon.textContent = '☀️';
      }
    });
  }

  // --- Auth State Logic ---
  const checkAuthState = () => {
    const currentUserStr = localStorage.getItem('currentUser');
    const authLink = document.querySelector('.nav-menu a[href="auth.html"]');
    
    if (currentUserStr && authLink) {
      const currentUser = JSON.parse(currentUserStr);
      
      // Đổi chữ "Tài khoản" thành Tên người dùng có icon dropdown
      const firstName = currentUser.fullName.split(' ').pop();
      authLink.innerHTML = `Hi, ${firstName} <span style="font-size: 0.8em; margin-left: 2px;">▼</span>`;
      authLink.href = '#';
      authLink.classList.add('logged-in-user');
      
      const parentLi = authLink.parentElement;
      parentLi.classList.add('user-dropdown-container');
      
      // Tạo dropdown menu
      const dropdownMenu = document.createElement('div');
      dropdownMenu.className = 'user-dropdown-menu';
      
      // Tạo nút Đăng xuất
      const logoutBtn = document.createElement('a');
      logoutBtn.href = '#';
      logoutBtn.className = 'logout-btn';
      logoutBtn.innerHTML = 'Đăng xuất <span>🚪</span>';
      
      logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        localStorage.removeItem('currentUser');
        if (window.showToast) {
          window.showToast('Đã đăng xuất thành công!', 'success');
        }
        setTimeout(() => window.location.reload(), 1000);
      });
      
      dropdownMenu.appendChild(logoutBtn);
      parentLi.appendChild(dropdownMenu);
      
      // Sự kiện bấm vào tên để mở dropdown (hỗ trợ mobile tốt hơn)
      authLink.addEventListener('click', (e) => {
        e.preventDefault();
        dropdownMenu.classList.toggle('active');
      });
      
      // Đóng dropdown khi click ra ngoài
      document.addEventListener('click', (e) => {
        if (!parentLi.contains(e.target)) {
          dropdownMenu.classList.remove('active');
        }
      });
    }
  };
  checkAuthState();

  // 1. Header & 3D Shoe Scroll Effect
  const header = document.querySelector('header');
  const heroShoe = document.getElementById('heroShoe');
  
  const handleScroll = () => {
    // Header scrolled effect
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    
    // 3D Shoe Rotate on Scroll
    if (heroShoe) {
      const scrollY = window.scrollY;
      const rotateDeg = (scrollY * 0.5) % 360; // adjust speed by changing 0.5
      heroShoe.setAttribute('camera-orbit', `${rotateDeg}deg 75deg 105%`);
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check on load

  // 2. Mobile Menu Toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navMenu = document.querySelector('.nav-menu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      navToggle.classList.toggle('active');
      navMenu.classList.toggle('active');
    });

    // Close menu when clicking navigation links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navToggle.classList.remove('active');
        navMenu.classList.remove('active');
      });
    });
  }

  // 3. Shopping Cart Logic with Slide-out Drawer
  // Inject Cart Drawer Elements Dynamically if not present
  if (!document.getElementById('cartDrawer')) {
    const drawerHTML = `
      <div class="cart-drawer-overlay" id="cartDrawerOverlay"></div>
      <div class="cart-drawer" id="cartDrawer">
        <div class="cart-drawer-header">
          <h3>🏀 Giỏ hàng Minh Hiếu Store</h3>
          <button class="cart-drawer-close" id="cartDrawerClose">&times;</button>
        </div>
        <div class="cart-drawer-items" id="cartDrawerItems">
          <!-- Items will be injected here -->
        </div>
        <div class="cart-drawer-footer">
          <div class="cart-drawer-total">
            <span>Tổng cộng:</span>
            <span id="cartDrawerTotal">0 VNĐ</span>
          </div>
          <button class="btn btn-primary cart-checkout-btn" id="cartCheckoutBtn">Thanh Toán Ngay</button>
          <button class="cart-clear-btn" id="cartClearBtn">Xóa tất cả</button>
        </div>
      </div>
    `;
    document.body.insertAdjacentHTML('beforeend', drawerHTML);
  }

  const cartDrawer = document.getElementById('cartDrawer');
  const cartDrawerOverlay = document.getElementById('cartDrawerOverlay');
  const cartDrawerClose = document.getElementById('cartDrawerClose');
  const cartDrawerItems = document.getElementById('cartDrawerItems');
  const cartDrawerTotal = document.getElementById('cartDrawerTotal');
  const cartCheckoutBtn = document.getElementById('cartCheckoutBtn');
  const cartClearBtn = document.getElementById('cartClearBtn');
  const cartWidget = document.querySelector('.cart-widget');
  const cartCountEl = document.querySelector('.cart-count');

  // Load cart from LocalStorage
  let cart = JSON.parse(localStorage.getItem('minh_hieu_store_cart')) || [];

  const saveCart = () => {
    localStorage.setItem('minh_hieu_store_cart', JSON.stringify(cart));
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const updateCartCountUI = () => {
    if (cartCountEl) {
      cartCountEl.textContent = getCartCount();
    }
  };

  const formatPrice = (number) => {
    return number.toLocaleString('vi-VN') + ' VNĐ';
  };

  const renderCart = () => {
    if (!cartDrawerItems) return;
    
    if (cart.length === 0) {
      cartDrawerItems.innerHTML = '<div class="cart-empty-message">Giỏ hàng của bạn đang trống.</div>';
      if (cartDrawerTotal) cartDrawerTotal.textContent = '0 VNĐ';
      updateCartCountUI();
      return;
    }

    cartDrawerItems.innerHTML = '';
    let totalSum = 0;

    cart.forEach((item, index) => {
      const itemPriceNum = parseInt(item.price.replace(/\D/g, '')) || 0;
      const itemTotal = itemPriceNum * item.quantity;
      totalSum += itemTotal;

      const itemHTML = `
        <div class="cart-item">
          <img src="${item.img}" alt="${item.name}" class="cart-item-img">
          <div class="cart-item-details">
            <h4 class="cart-item-title">${item.name}</h4>
            <div class="cart-item-price-qty">
              <span class="cart-item-price">${item.price}</span>
              <span class="cart-item-qty">SL: ${item.quantity}</span>
            </div>
          </div>
          <button class="cart-item-remove" data-index="${index}">&times;</button>
        </div>
      `;
      cartDrawerItems.insertAdjacentHTML('beforeend', itemHTML);
    });

    if (cartDrawerTotal) {
      cartDrawerTotal.textContent = formatPrice(totalSum);
    }
    updateCartCountUI();
  };

  const openCart = () => {
    cartDrawer.classList.add('active');
    cartDrawerOverlay.classList.add('active');
  };

  const closeCart = () => {
    cartDrawer.classList.remove('active');
    cartDrawerOverlay.classList.remove('active');
  };

  // Toggle Cart click handler
  if (cartWidget) {
    cartWidget.addEventListener('click', (e) => {
      e.preventDefault();
      openCart();
    });
  }

  // Close Cart handlers
  if (cartDrawerClose) {
    cartDrawerClose.addEventListener('click', closeCart);
  }
  if (cartDrawerOverlay) {
    cartDrawerOverlay.addEventListener('click', closeCart);
  }

  // Expose add to cart globally
  window.addToCart = (itemName, itemPrice, itemImg, itemQty = 1) => {
    const existingItem = cart.find(item => item.name === itemName);
    if (existingItem) {
      existingItem.quantity += itemQty;
    } else {
      cart.push({
        name: itemName,
        price: itemPrice,
        img: itemImg,
        quantity: itemQty
      });
    }
    saveCart();
    renderCart();
    window.showToast(`Đã thêm <strong>${itemName}</strong> vào giỏ hàng!`, 'success');
    openCart();
  };

  // Add Item to Cart (from Product Cards)
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (btn) {
      e.preventDefault();
      const card = btn.closest('.product-card');
      if (card) {
        const name = card.querySelector('.product-title').textContent.trim();
        const price = card.querySelector('.product-price').textContent.trim();
        const img = card.querySelector('.product-img').src;

        if(window.addToCart) {
          window.addToCart(name, price, img, 1);
        }
      }
    }
  });

  // Remove Item from Cart
  if (cartDrawerItems) {
    cartDrawerItems.addEventListener('click', (e) => {
      if (e.target.classList.contains('cart-item-remove')) {
        const index = parseInt(e.target.getAttribute('data-index'));
        cart.splice(index, 1);
        saveCart();
        renderCart();
      }
    });
  }

  // Clear Cart
  if (cartClearBtn) {
    cartClearBtn.addEventListener('click', () => {
      if (confirm('Bạn có chắc chắn muốn xóa toàn bộ sản phẩm khỏi giỏ hàng?')) {
        cart = [];
        saveCart();
        renderCart();
      }
    });
  }

  // Checkout Handler
  if (cartCheckoutBtn) {
    cartCheckoutBtn.addEventListener('click', () => {
      if (cart.length === 0) {
        window.showToast('Giỏ hàng trống! Hãy thêm sản phẩm trước khi thanh toán.', 'error');
        return;
      }
      window.showToast('Thanh toán thành công! Đơn hàng đang được xử lý.', 'success');
      cart = [];
      saveCart();
      renderCart();
      closeCart();
    });
  }

  // Initial render
  renderCart();

  // 4. Products Filtering (If on products page)
  const filterTabs = document.querySelectorAll('.filter-tab');
  const productCards = document.querySelectorAll('.product-card');

  if (filterTabs.length > 0 && productCards.length > 0) {
    filterTabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Remove active class from all tabs, add to clicked one
        filterTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const category = tab.getAttribute('data-category');

        productCards.forEach(card => {
          const cardCategory = card.getAttribute('data-category');
          if (category === 'all' || cardCategory === category) {
            card.classList.remove('hidden');
          } else {
            card.classList.add('hidden');
          }
        });
      });
    });
  }

  // 5. Scroll Reveal Fallback (For browsers not supporting animation-timeline)
  if (!CSS.supports('(animation-timeline: view()) and (animation-range: entry)')) {
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          // Optional: stop observing once revealed
          // observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const animatedCards = document.querySelectorAll('.category-card, .product-card');
    animatedCards.forEach(card => revealObserver.observe(card));
    
    // In case of filtering, immediately make visible elements that are in viewport
    const checkVisibility = () => {
      animatedCards.forEach(card => {
        const rect = card.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          card.classList.add('is-visible');
        }
      });
    };
    
    // Call after a short delay to allow layout
    setTimeout(checkVisibility, 100);
  }
});
