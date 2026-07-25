document.addEventListener('DOMContentLoaded', () => {
  // 1. Get Product ID from URL
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get('id');

  const container = document.getElementById('productDetailContainer');
  const breadcrumbName = document.getElementById('breadcrumbName');
  const relatedGrid = document.getElementById('relatedProductsGrid');

  // 2. Fetch Product Data
  // Assuming productsData is available from productsData.js
  if (typeof productsData === 'undefined' || !productId) {
    showError();
    return;
  }

  const product = getProductById(productId);

  if (!product) {
    showError();
    return;
  }

  // 3. Render Product Detail
  renderProductDetail(product);
  
  // 4. Render Related Products
  renderRelatedProducts(product);

  function showError() {
    breadcrumbName.textContent = 'Lỗi';
    container.innerHTML = `
      <div class="error-message" style="grid-column: 1 / -1; text-align: center;">
        <h2>Không tìm thấy sản phẩm!</h2>
        <p>Sản phẩm bạn đang tìm kiếm không tồn tại hoặc đã bị xóa.</p>
        <a href="products.html" class="btn btn-primary" style="margin-top: 20px;">Quay lại cửa hàng</a>
      </div>
    `;
  }

  function renderProductDetail(p) {
    breadcrumbName.textContent = p.name;
    document.title = `${p.name} | Minh Hiếu Store`;

    let badgeHTML = '';
    if (p.badge) {
      badgeHTML = `<span class="product-detail-badge ${p.badgeClass}">${p.badge}</span>`;
    }

    container.innerHTML = `
      <!-- Left: Image Gallery -->
      <div class="product-gallery">
        <div class="main-image-wrapper">
          ${badgeHTML}
          <img src="${p.img}" alt="${p.name}" id="mainProductImage">
        </div>
      </div>

      <!-- Right: Product Info -->
      <div class="product-info-col">
        <div class="detail-category">${p.category}</div>
        <h1 class="detail-title">${p.name}</h1>
        <div class="detail-price-wrapper">
          <div class="detail-price">${p.price}</div>
          ${p.badge === 'Sale' || p.badge === 'Bán Chạy' || p.badge === 'Hot' ? '<div class="detail-original-price">5.200.000 VNĐ</div><div class="detail-discount-tag">-25%</div>' : ''}
        </div>
        
        <p class="detail-desc-short">${p.desc}</p>
        
        <!-- Size Selector -->
        ${p.categorySlug === 'shoes' || p.categorySlug === 'apparel' ? `
        <div class="product-options">
          <div class="option-header">
            <span class="option-title">Kích thước (Size)</span>
            <a href="#" class="size-guide">Bảng size</a>
          </div>
          <div class="size-selector">
            <button class="size-btn">S</button>
            <button class="size-btn active">M</button>
            <button class="size-btn">L</button>
            <button class="size-btn">XL</button>
          </div>
        </div>
        ` : ''}

        <div class="product-actions">
          <div class="quantity-selector">
            <button class="quantity-btn" id="btnMinus">-</button>
            <input type="number" class="quantity-input" id="inputQuantity" value="1" min="1" max="99">
            <button class="quantity-btn" id="btnPlus">+</button>
          </div>
          <button class="btn-add-large" id="btnAddToCart">THÊM VÀO GIỎ HÀNG</button>
        </div>

        <div class="product-trust-badges">
          <div class="trust-badge">
            <span class="trust-icon">🚚</span>
            <span>Giao hàng toàn quốc</span>
          </div>
          <div class="trust-badge">
            <span class="trust-icon">✅</span>
            <span>Cam kết chính hãng</span>
          </div>
          <div class="trust-badge">
            <span class="trust-icon">🔄</span>
            <span>Đổi trả trong 7 ngày</span>
          </div>
        </div>
      </div>
    `;

    // Render Tabs Section below main info
    const tabsHTML = `
      <div class="product-tabs-container">
        <div class="product-tabs">
          <button class="tab-btn active" data-tab="tab-desc">Chi tiết sản phẩm</button>
          <button class="tab-btn" data-tab="tab-shipping">Chính sách vận chuyển</button>
          <button class="tab-btn" data-tab="tab-reviews">Đánh giá (5)</button>
        </div>
        <div class="tab-content active" id="tab-desc">
          <h3>Thông tin chi tiết</h3>
          <p>${p.desc}</p>
          <p>Sản phẩm <strong>${p.name}</strong> là một trong những mặt hàng được săn đón nhất tại Minh Hiếu Store. Với thiết kế hiện đại, chất liệu cao cấp và sự tỉ mỉ trong từng đường nét, đây chắc chắn là sự lựa chọn hoàn hảo cho niềm đam mê bóng rổ của bạn.</p>
          <ul>
            <li><strong>Thương hiệu:</strong> Chính hãng 100%</li>
            <li><strong>Chất liệu:</strong> Cao cấp, độ bền cao, thân thiện với người dùng</li>
            <li><strong>Công năng:</strong> Tối ưu hóa hiệu suất trên sân thi đấu</li>
            <li><strong>Bảo hành:</strong> Hỗ trợ bảo hành lỗi nhà sản xuất</li>
          </ul>
        </div>
        <div class="tab-content" id="tab-shipping">
          <h3>Chính sách vận chuyển & Đổi trả</h3>
          <p>🚚 <strong>Miễn phí vận chuyển</strong> cho đơn hàng từ 1.000.000đ trở lên.</p>
          <p>📦 <strong>Thời gian giao hàng:</strong> 1-3 ngày làm việc đối với khu vực trung tâm, 3-5 ngày đối với các tỉnh thành khác.</p>
          <p>🔄 <strong>Đổi trả dễ dàng:</strong> Quý khách được quyền đổi size hoặc trả hàng hoàn tiền trong vòng 7 ngày kể từ ngày nhận hàng, với điều kiện sản phẩm còn nguyên tem mác và chưa qua sử dụng.</p>
        </div>
        <div class="tab-content" id="tab-reviews">
          <h3>Đánh giá từ khách hàng</h3>
          <div class="review-item">
            <div class="review-header">
              <strong>Nguyễn Văn A</strong> <span class="stars">⭐⭐⭐⭐⭐</span>
            </div>
            <p>Sản phẩm rất tuyệt vời, giao hàng nhanh chóng, đúng như mô tả!</p>
          </div>
          <div class="review-item">
            <div class="review-header">
              <strong>Trần Thị B</strong> <span class="stars">⭐⭐⭐⭐⭐</span>
            </div>
            <p>Shop tư vấn nhiệt tình, giày mang rất êm chân và ôm vừa vặn.</p>
          </div>
        </div>
      </div>
    `;

    // Insert tabs after the product detail container
    container.insertAdjacentHTML('afterend', tabsHTML);

    // Tab Logic
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(btn.getAttribute('data-tab')).classList.add('active');
      });
    });

    // Size Selection Logic
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        sizeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
      });
    });

    // Quantity Logic
    const btnMinus = document.getElementById('btnMinus');
    const btnPlus = document.getElementById('btnPlus');
    const inputQty = document.getElementById('inputQuantity');
    const btnAdd = document.getElementById('btnAddToCart');

    btnMinus.addEventListener('click', () => {
      let val = parseInt(inputQty.value) || 1;
      if (val > 1) {
        inputQty.value = val - 1;
      }
    });

    btnPlus.addEventListener('click', () => {
      let val = parseInt(inputQty.value) || 1;
      if (val < 99) {
        inputQty.value = val + 1;
      }
    });

    inputQty.addEventListener('change', () => {
      let val = parseInt(inputQty.value);
      if (isNaN(val) || val < 1) inputQty.value = 1;
      if (val > 99) inputQty.value = 99;
    });

    // Add to Cart Logic
    btnAdd.addEventListener('click', () => {
      const qty = parseInt(inputQty.value) || 1;
      if (window.addToCart) {
        window.addToCart(p.name, p.price, p.img, qty);
      } else {
        alert('Có lỗi xảy ra, vui lòng thử lại sau.');
      }
    });
  }

  function renderRelatedProducts(currentProduct) {
    if (!relatedGrid) return;
    
    // Find products in same category, exclude current one
    const related = productsData
      .filter(p => p.categorySlug === currentProduct.categorySlug && p.id !== currentProduct.id)
      .slice(0, 4); // Show max 4

    // If not enough related, just show some random ones
    if (related.length < 4) {
      const more = productsData.filter(p => p.id !== currentProduct.id && !related.includes(p));
      related.push(...more.slice(0, 4 - related.length));
    }

    relatedGrid.innerHTML = related.map(p => renderProductCard(p)).join('');
  }
});
