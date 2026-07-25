const productsData = [
  {
    id: 'p1',
    name: 'Bóng rổ Molten GG7X',
    price: '1.250.000 VNĐ',
    img: 'images/molten-gg7x.jpg',
    category: 'Bóng rổ',
    categorySlug: 'basketball',
    badge: 'Bán Chạy',
    badgeClass: 'hot',
    desc: 'Chất liệu da PU cao cấp, bám tay tốt, thích hợp cho cả thi đấu trong nhà và ngoài trời. Bề mặt sần đặc trưng của Molten giúp tăng cường độ bám và kiểm soát bóng cực tốt.'
  },
  {
    id: 'p2',
    name: 'Giày Nike Kyrie 7 "Day 1"',
    price: '3.450.000 VNĐ',
    img: 'images/nike-kyrie-7.jpg',
    category: 'Giày bóng rổ',
    categorySlug: 'shoes',
    badge: 'Hot',
    badgeClass: 'hot',
    desc: 'Thiết kế cổ lửng ôm chân, đệm Air Zoom Turbo nhạy bén và mặt đế cao su bám sân cực tốt. Phù hợp cho các hậu vệ cần tốc độ và độ linh hoạt cao.'
  },
  {
    id: 'p3',
    name: 'Áo đấu Chicago Bulls Retro #23',
    price: '850.000 VNĐ',
    img: 'images/chicago-bulls-retro.jpg',
    category: 'Áo đấu & Phụ kiện',
    categorySlug: 'apparel',
    badge: 'Retro',
    badgeClass: '',
    desc: 'Áo đấu huyền thoại Chicago Bulls số 23 của Michael Jordan, chất liệu vải mesh tổ ong siêu thoáng khí. Logo thêu nổi cực kỳ tỉ mỉ và sắc nét.'
  },
  {
    id: 'p4',
    name: 'Bóng rổ Spalding TF-150',
    price: '450.000 VNĐ',
    img: 'images/spalding-tf150.jpg',
    category: 'Bóng rổ',
    categorySlug: 'basketball',
    badge: '',
    badgeClass: '',
    desc: 'Chất liệu cao su siêu bền bỉ, thiết kế rãnh bóng sâu, tối ưu cho tập luyện ngoài trời (outdoor). Độ nảy chuẩn mực và độ bền cao theo thời gian.'
  },
  {
    id: 'p5',
    name: 'Giày Adidas Harden Vol 5',
    price: '2.890.000 VNĐ',
    img: 'images/adidas-harden-vol5.jpg',
    category: 'Giày bóng rổ',
    categorySlug: 'shoes',
    badge: 'Mới',
    badgeClass: 'new',
    desc: 'Công nghệ đệm Boost êm ái kết hợp Lightstrike siêu nhẹ giúp phản hồi lực cực nhanh trong mỗi bước chạy. Form giày Futurenatural đúc nguyên khối siêu ôm.'
  },
  {
    id: 'p6',
    name: 'Áo đấu LA Lakers #23 Lebron James',
    price: '950.000 VNĐ',
    img: 'images/lakers-lebron-james.jpg',
    category: 'Áo đấu & Phụ kiện',
    categorySlug: 'apparel',
    badge: '',
    badgeClass: '',
    desc: 'Áo đấu Los Angeles Lakers số 23 Lebron James màu vàng truyền thống, chất vải co giãn và thấm hút tốt.'
  },
  {
    id: 'p7',
    name: 'Bóng rổ Wilson Evolution',
    price: '1.850.000 VNĐ',
    img: 'images/wilson-evolution.jpg',
    category: 'Bóng rổ',
    categorySlug: 'basketball',
    badge: 'Best Seller',
    badgeClass: 'hot',
    desc: 'Bóng thi đấu trong nhà (indoor) số 1 thế giới, chất liệu da Microfiber cực mềm mại và bền bỉ. Cảm giác bóng tuyệt vời ngay từ lần chạm đầu tiên.'
  },
  {
    id: 'p8',
    name: 'Giày UA Curry Flow 8',
    price: '3.990.000 VNĐ',
    img: 'images/under-armour-curry-8.jpg',
    category: 'Giày bóng rổ',
    categorySlug: 'shoes',
    badge: 'Hot',
    badgeClass: 'hot',
    desc: 'Công nghệ đế Flow không cao su siêu nhẹ, đem lại độ bám sân tuyệt đối và khả năng đảo hướng linh hoạt. Thân giày dệt kim cực thoáng.'
  },
  {
    id: 'p9',
    name: 'Áo đấu Celtics #0 Jayson Tatum',
    price: '890.000 VNĐ',
    img: 'images/celtics-tatum.jpg',
    category: 'Áo đấu & Phụ kiện',
    categorySlug: 'apparel',
    badge: '',
    badgeClass: '',
    desc: 'Áo đấu Boston Celtics số 0 Tatum màu xanh lá đặc trưng, chất thun co giãn chuyên dụng cho tập luyện.'
  },
  {
    id: 'p10',
    name: 'Vớ bóng rổ Nike Elite Socks',
    price: '250.000 VNĐ',
    img: 'images/nike-elite-socks.jpg',
    category: 'Áo đấu & Phụ kiện',
    categorySlug: 'apparel',
    badge: '',
    badgeClass: '',
    desc: 'Đệm lót êm ái vùng gót và mũi chân, chống trơn trượt hiệu quả và bảo vệ bàn chân tối ưu khỏi phồng rộp.'
  },
  {
    id: 'p11',
    name: 'Lưới bóng rổ xịn Heavy Duty',
    price: '180.000 VNĐ',
    img: 'images/basketball-hoop-net.jpg',
    category: 'Áo đấu & Phụ kiện',
    categorySlug: 'apparel',
    badge: '',
    badgeClass: '',
    desc: 'Sợi nylon cao cấp siêu dày, chống mài mòn và chịu được mọi thời tiết khắc nghiệt ngoài trời.'
  },
  {
    id: 'p12',
    name: 'Băng tay nén cơ Nike Pro Sleeve',
    price: '350.000 VNĐ',
    img: 'images/nike-arm-sleeve.jpg',
    category: 'Áo đấu & Phụ kiện',
    categorySlug: 'apparel',
    badge: '',
    badgeClass: '',
    desc: 'Băng khuỷu tay co giãn 4 chiều giúp nén cơ, tăng tuần hoàn máu và bảo vệ khỏi va quệt trầy xước.'
  }
];

// Hàm tiện ích lấy thông tin sản phẩm theo ID
function getProductById(id) {
  return productsData.find(p => p.id === id);
}

// Hàm tiện ích render product card
function renderProductCard(product) {
  let badgeHTML = '';
  if (product.badge) {
    badgeHTML = `<span class="product-badge ${product.badgeClass}">${product.badge}</span>`;
  }

  return `
    <div class="product-card" data-category="${product.categorySlug}">
      <a href="product-detail.html?id=${product.id}" class="product-link">
        <div class="product-img-wrapper">
          ${badgeHTML}
          <img src="${product.img}" alt="${product.name}" class="product-img">
        </div>
      </a>
      <div class="product-info">
        <span class="product-category">${product.category}</span>
        <a href="product-detail.html?id=${product.id}" class="product-link">
          <h3 class="product-title">${product.name}</h3>
        </a>
        <p class="product-desc">${product.desc}</p>
        <div class="product-price-row">
          <span class="product-price">${product.price}</span>
          <button class="add-to-cart-btn" aria-label="Thêm ${product.name} vào giỏ hàng" data-product-id="${product.id}" data-name="${product.name}" data-price="${product.price}" data-img="${product.img}">Thêm Giỏ Hàng</button>
        </div>
      </div>
    </div>
  `;
}
