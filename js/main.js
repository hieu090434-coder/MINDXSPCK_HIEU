document.addEventListener('DOMContentLoaded', () => {
  // 1. Header Scroll Effect
  const header = document.querySelector('header');
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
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

  // Add Item to Cart
  document.body.addEventListener('click', (e) => {
    const btn = e.target.closest('.add-to-cart-btn');
    if (btn) {
      e.preventDefault();
      const card = btn.closest('.product-card');
      if (card) {
        const name = card.querySelector('.product-title').textContent.trim();
        const price = card.querySelector('.product-price').textContent.trim();
        const img = card.querySelector('.product-img').src;

        // Check if item exists in cart
        const existingItem = cart.find(item => item.name === name);
        if (existingItem) {
          existingItem.quantity += 1;
        } else {
          cart.push({
            name,
            price,
            img,
            quantity: 1
          });
        }

        saveCart();
        renderCart();
        openCart(); // Show cart immediately for feedback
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
        alert('Giỏ hàng trống! Hãy thêm sản phẩm trước khi thanh toán.');
        return;
      }
      alert('Cảm ơn bạn đã tin tưởng mua sắm tại Minh Hiếu Store! Đơn hàng của bạn đã được ghi nhận thành công và đang được chuẩn bị giao đi.');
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
});
