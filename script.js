/* ==========================================================================
   1. DATA STRUCURES (Sản phẩm & Hướng dẫn)
   ========================================================================== */
const products = [
    {
        id: 1,
        name: 'Nike Air Max Classic',
        price: 2990000,
        image: 'https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?w=400',
        description: 'Giày thể thao Nike chính hãng',
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 2,
        name: 'Adidas Ultraboost',
        price: 3490000,
        image: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400',
        description: 'Giày chạy bộ cao cấp',
        sizes: [39, 40, 41, 42, 43, 44]
    },
    {
        id: 3,
        name: 'Puma Classic White',
        price: 1990000,
        image: 'https://images.unsplash.com/photo-1656164753657-8ff832063a71?w=400',
        description: 'Giày sneaker trắng cổ điển',
        sizes: [38, 39, 40, 41, 42]
    },
    {
        id: 4,
        name: 'Nike Jordan Retro',
        price: 4290000,
        image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=400',
        description: 'Giày bóng rổ huyền thoại',
        sizes: [39, 40, 41, 42, 43, 44, 45]
    },
    {
        id: 5,
        name: 'Adidas Stan Smith',
        price: 2490000,
        image: 'https://images.unsplash.com/flagged/photo-1556637640-2c80d3201be8?w=400',
        description: 'Giày tennis kinh điển',
        sizes: [38, 39, 40, 41, 42, 43]
    },
    {
        id: 6,
        name: 'Nike Air Max 95',
        price: 3790000,
        image: 'https://images.unsplash.com/photo-1550399865-ec7d23b18e8e?w=400',
        description: 'Thiết kế đột phá năng động',
        sizes: [39, 40, 41, 42, 43, 44]
    },
    {
        id: 7,
        name: 'Nike Air Force 1',
        price: 2790000,
        image: 'https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?w=400',
        description: 'Biểu tượng văn hóa đường phố',
        sizes: [38, 39, 40, 41, 42, 43, 44]
    },
    {
        id: 8,
        name: 'Nike Zoom Pegasus',
        price: 3290000,
        image: 'https://images.unsplash.com/photo-1625860191460-10a66c7384fb?w=400',
        description: 'Giày chạy bộ hiệu suất cao',
        sizes: [39, 40, 41, 42, 43]
    }
];

const labGuides = [
    {
        id: 1,
        title: 'Lab01: HTML',
        lessons: [
            { name: 'Lab1_3', description: 'Bài thực hành cơ bản về HTML - cấu trúc trang web', steps: ['Tạo file HTML với cấu trúc DOCTYPE', 'Thêm thẻ head và body', 'Chèn tiêu đề h1-h6 và đoạn văn p', 'Thêm hình ảnh và liên kết href'] },
            { name: 'Lab1_4', description: 'Thực hành HTML nâng cao - semantic elements', steps: ['Sử dụng các thẻ semantic: header, footer, nav', 'Tạo section và article', 'Thêm aside và main', 'Hoàn thiện cấu trúc trang web đầy đủ'] }
        ]
    },
    {
        id: 2,
        title: 'Lab02: Table & List',
        lessons: [
            { name: 'Lab2_1', description: 'Tạo bảng dữ liệu với table, tr, td, th', steps: ['Tạo bảng đơn giản với table', 'Thêm tiêu đề cột với th', 'Ghép ô với colspan và rowspan', 'Định dạng border và padding'] },
            { name: 'Lab2_2', description: 'Danh sách có thứ tự và không thứ tự', steps: ['Tạo ul và li cho danh sách không thứ tự', 'Tạo ol và li cho danh sách có thứ tự', 'Lồng danh sách nhiều cấp', 'Tùy chỉnh kiểu bullet'] },
            { name: 'Lab2_3', description: 'Kết hợp bảng và danh sách trong layout', steps: ['Kết hợp table với list', 'Tạo menu dạng danh sách', 'Định dạng CSS cho table', 'Responsive table cơ bản'] }
        ]
    },
    {
        id: 3,
        title: 'Lab03: Frame & Form',
        lessons: [
            { name: 'Lab3_1', description: 'Tạo form nhập liệu cơ bản', steps: ['Tạo form với thẻ form', 'Thêm input text, email, password', 'Tạo nút submit và reset', 'Thêm label cho các trường input'] },
            { name: 'Lab3_2', description: 'Các loại input nâng cao', steps: ['Sử dụng checkbox và radio', 'Tạo select dropdown', 'Thêm textarea nhiều dòng', 'Validate form cơ bản với required'] },
            { name: 'Lab3_3', description: 'Iframe và nhúng nội dung', steps: ['Nhúng trang web với iframe', 'Tùy chỉnh width và height', 'Nhúng Google Maps', 'Xử lý sandbox attribute'] }
        ]
    },
    {
        id: 4,
        title: 'Lab04: CSS cơ bản',
        lessons: [
            { name: 'Lab4_1', description: 'Selector và thuộc tính CSS cơ bản', steps: ['Sử dụng inline, internal, external CSS', 'Áp dụng selector tag, class, id', 'Thiết lập color, font-size, font-family', 'Sử dụng background và border'] },
            { name: 'Lab4_2', description: 'Box model trong CSS', steps: ['Hiểu margin, padding, border', 'Tính toán width và height', 'Sử dụng box-sizing', 'Debug box model bằng DevTools'] },
            { name: 'Lab4_3', description: 'Typography và màu sắc', steps: ['Nhúng Google Fonts', 'Thiết lập font-weight, line-height', 'Sử dụng màu hex, rgb, hsl', 'Tạo text-shadow và effects'] }
        ]
    },
    {
        id: 5,
        title: 'Lab05: Các thuộc tính CSS',
        lessons: [
            { name: 'Lab5_1', description: 'Display và Visibility', steps: ['Phân biệt block, inline, inline-block', 'Sử dụng display: none vs visibility', 'Hiểu overflow và clip', 'Tạo layout cơ bản với display'] },
            { name: 'Lab5_2', description: 'Position trong CSS', steps: ['Phân biệt static, relative, absolute', 'Sử dụng fixed và sticky', 'Hiểu z-index và stacking context', 'Thực hành overlay và tooltip'] },
            { name: 'Lab5_3', description: 'Transition và Animation', steps: ['Tạo transition mượt mà', 'Sử dụng @keyframes', 'Áp dụng animation-duration và delay', 'Tạo hiệu ứng hover đẹp'] },
            { name: 'Lab5_4', description: 'Pseudo-class và Pseudo-element', steps: ['Sử dụng :hover, :focus, :active', 'Áp dụng :nth-child và :first-child', 'Tạo nội dung với ::before và ::after', 'Style form với pseudo-class'] }
        ]
    },
    {
        id: 6,
        title: 'Lab06: Xây dựng layout responsive bằng CSS',
        lessons: [
            { name: 'Lab6_1', description: 'Flexbox cơ bản', steps: ['Kích hoạt flexbox với display: flex', 'Sử dụng flex-direction và flex-wrap', 'Căn chỉnh với justify-content', 'Căn chỉnh với align-items'] },
            { name: 'Lab6_2', description: 'CSS Grid Layout', steps: ['Tạo grid với grid-template-columns', 'Định nghĩa grid-template-rows', 'Đặt item vào grid với grid-area', 'Tạo gap giữa các ô grid'] },
            { name: 'Lab6_3', description: 'Responsive Design với Media Query', steps: ['Hiểu khái niệm mobile-first', 'Viết @media query breakpoints', 'Điều chỉnh layout theo màn hình', 'Test responsive với DevTools'] }
        ]
    },
    {
        id: 7,
        title: 'Lab07: Javascript',
        lessons: [
            { name: 'Lab7_1', description: 'Biến, kiểu dữ liệu và toán tử', steps: ['Khai báo var, let, const', 'Các kiểu dữ liệu: string, number, boolean', 'Toán tử số học và so sánh', 'Câu lệnh điều kiện if/else'] },
            { name: 'Lab7_2', description: 'Vòng lặp và hàm', steps: ['Vòng lặp for, while, do-while', 'Khai báo và gọi hàm', 'Tham số và giá trị trả về', 'Hàm mũi tên (arrow function)'] }
        ]
    },
    {
        id: 8,
        title: 'Lab08: Javascript nâng cao',
        lessons: [
            { name: 'Lab8_1', description: 'DOM Manipulation', steps: ['Chọn phần tử với querySelector', 'Thay đổi nội dung với innerHTML', 'Thêm/xóa class với classList', 'Tạo và chèn phần tử động'] },
            { name: 'Lab8_2', description: 'Events và Fetch API', steps: ['Lắng nghe sự kiện với addEventListener', 'Xử lý form submit', 'Gọi API với fetch()', 'Xử lý Promise và async/await'] }
        ]
    }
];

/* ==========================================================================
   2. APPLICATION STATE (Trạng thái ứng dụng)
   ========================================================================== */
// Lấy dữ liệu giỏ hàng cũ từ LocalStorage nếu có
let cart = JSON.parse(localStorage.getItem('sneaker_cart')) || [];
let selectedSizes = {};

/* ==========================================================================
   3. INITIALIZATION (Khởi chạy hệ thống)
   ========================================================================== */
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
    renderLabGuides();
    setupEventListeners();
    updateCartUI(); // Cập nhật lại UI giỏ hàng từ localStorage vừa tải
});

/* ==========================================================================
   4. RENDER FUNCTIONS (Hàm hiển thị giao diện)
   ========================================================================== */
function renderProducts() {
    const grid = document.getElementById('productsGrid');
    if (!grid) return;

    grid.innerHTML = products.map(product => `
        <div class="product-card" data-id="${product.id}">
            <div class="product-image-wrapper">
                <img src="${product.image}" alt="${product.name}" class="product-image" loading="lazy">
                <button class="favorite-btn" onclick="toggleFavorite(${product.id})" aria-label="Thêm vào yêu thích">
                    <span id="heart-${product.id}">♡</span>
                </button>
            </div>
            <div class="product-content">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <p class="product-price">${formatPrice(product.price)}</p>
                
                <div class="size-selector">
                    <span class="size-label">Chọn size:</span>
                    <div class="size-options">
                        ${product.sizes.map(size => `
                            <button class="size-btn" onclick="selectSize(${product.id}, ${size})" data-product="${product.id}" data-size="${size}">
                                ${size}
                            </button>
                        `).join('')}
                    </div>
                </div>
                
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})" id="cart-btn-${product.id}" disabled>
                    🛒 Thêm vào giỏ
                </button>
            </div>
        </div>
    `).join('');
}

function renderLabGuides() {
    const grid = document.getElementById('labGrid');
    if (!grid) return;

    grid.innerHTML = labGuides.map(guide => `
        <div class="lab-card">
            <div class="lab-card-content">
                <h3 class="lab-card-title">${guide.title}</h3>
                <ul class="lab-lesson-list">
                    ${guide.lessons.map(lesson => `
                        <li class="lab-lesson-item">${lesson.name}</li>
                    `).join('')}
                </ul>
                <button class="lab-detail-btn" onclick="openLabModal(${guide.id})">Xem chi tiết</button>
            </div>
        </div>
    `).join('');
}

function openLabModal(labId) {
    const guide = labGuides.find(g => g.id === labId);
    if (!guide) return;

    const modal = document.getElementById('labModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');

    modalTitle.textContent = guide.title;
    modalBody.innerHTML = guide.lessons.map(lesson => `
        <div class="modal-lesson">
            <h4 class="modal-lesson-name">${lesson.name}</h4>
            <p class="modal-lesson-desc">${lesson.description}</p>
            <ol class="modal-steps">
                ${lesson.steps.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `).join('');

    modal.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
}

function closeLabModal() {
    document.getElementById('labModal').classList.add('hidden');
    document.body.style.overflow = '';
}



/* ==========================================================================
   5. CORE LOGIC & INTERACTION (Xử lý sự kiện & Logic nghiệp vụ)
   ========================================================================== */
function setupEventListeners() {
    // 5.1 Menu Mobile
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const navMobile = document.getElementById('navMobile');
    if (mobileMenuBtn && navMobile) {
        mobileMenuBtn.addEventListener('click', () => {
            navMobile.classList.toggle('hidden');
        });
    }
    
    // 5.2 Điều hướng mượt (Smooth Scrolling)
    document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const section = e.target.dataset.section;
            if (section) {
                scrollToSection(section);
                if (navMobile) navMobile.classList.add('hidden');
                
                // Cập nhật trạng thái Active trên thanh Menu
                document.querySelectorAll('.nav-link, .nav-link-mobile').forEach(l => l.classList.remove('active'));
                document.querySelectorAll(`[data-section="${section}"]`).forEach(l => l.classList.add('active'));
            }
        });
    });
    
    // 5.3 Sự kiện đóng/mở giỏ hàng
    const cartBtn = document.getElementById('cartBtn');
    const cartCloseBtn = document.getElementById('cartCloseBtn');
    const cartOverlay = document.getElementById('cartOverlay');
    const continueShopping = document.getElementById('continueShopping');
    
    if (cartBtn) cartBtn.addEventListener('click', openCart);
    if (cartCloseBtn) cartCloseBtn.addEventListener('click', closeCart);
    if (cartOverlay) cartOverlay.addEventListener('click', closeCart);
    if (continueShopping) continueShopping.addEventListener('click', closeCart);
}

function formatPrice(price) {
    return price.toLocaleString('vi-VN') + ' ₫';
}

function scrollToSection(section) {
    const element = document.getElementById(section);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

function selectSize(productId, size) {
    selectedSizes[productId] = size;
    
    // Reset lựa chọn size cũ của sản phẩm này trên UI
    document.querySelectorAll(`[data-product="${productId}"]`).forEach(btn => {
        btn.classList.remove('selected');
    });
    
    // Thêm class được chọn cho nút hiện tại
    const targetBtn = document.querySelector(`[data-product="${productId}"][data-size="${size}"]`);
    if (targetBtn) targetBtn.classList.add('selected');
    
    // Kích hoạt nút "Thêm vào giỏ"
    const cartBtn = document.getElementById(`cart-btn-${productId}`);
    if (cartBtn) cartBtn.disabled = false;
}

function toggleFavorite(productId) {
    const heart = document.getElementById(`heart-${productId}`);
    if (!heart) return;
    const btn = heart.parentElement;
    
    if (heart.textContent === '♡') {
        heart.textContent = '♥';
        btn.classList.add('active');
    } else {
        heart.textContent = '♡';
        btn.classList.remove('active');
    }
}

function addToCart(productId) {
    const size = selectedSizes[productId];
    if (!size) return;
    
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId && item.size === size);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            price: product.price,
            image: product.image,
            size: size,
            quantity: 1
        });
    }
    
    // Đồng bộ state lên giao diện và lưu trữ
    saveAndRefreshCart();
    openCart();
    
    // Reset lại ô chọn kích cỡ (Size) sau khi thêm thành công
    delete selectedSizes[productId];
    document.querySelectorAll(`[data-product="${productId}"]`).forEach(btn => {
        btn.classList.remove('selected');
    });
    const cartBtn = document.getElementById(`cart-btn-${productId}`);
    if (cartBtn) cartBtn.disabled = true;
}

function updateQuantity(productId, size, change) {
    const item = cart.find(i => i.id === productId && i.size === size);
    if (item) {
        item.quantity += change;
        // Nếu số lượng giảm xuống 0, tự động xóa khỏi giỏ
        if (item.quantity <= 0) {
            removeFromCart(productId, size);
        } else {
            saveAndRefreshCart();
        }
    }
}

function removeFromCart(productId, size) {
    cart = cart.filter(item => !(item.id === productId && item.size === size));
    saveAndRefreshCart();
}

// Hàm bổ trợ lưu LocalStorage tránh lặp mã (DRY Principle)
function saveAndRefreshCart() {
    localStorage.setItem('sneaker_cart', JSON.stringify(cart));
    updateCartUI();
}

/* ==========================================================================
   6. UI CART UPDATER (Cập nhật giao diện giỏ hàng)
   ========================================================================== */
function updateCartUI() {
    const cartBadge = document.getElementById('cartBadge');
    const cartItems = document.getElementById('cartItems');
    const cartFooter = document.getElementById('cartFooter');
    const cartTotalPrice = document.getElementById('cartTotalPrice');
    
    if (!cartItems) return;

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    if (cartBadge) {
        cartBadge.textContent = totalItems;
        cartBadge.style.display = totalItems > 0 ? 'flex' : 'none';
    }
    
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <p style="font-weight: 600; font-size: 1.1rem; margin-bottom: 0.25rem;">Giỏ hàng trống</p>
                <p style="font-size: 0.875rem; color:#9ca3af;">Hãy thêm sản phẩm vào giỏ hàng!</p>
            </div>
        `;
        if (cartFooter) cartFooter.classList.add('hidden');
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item">
                <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                <div class="cart-item-details">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-size">Size: ${item.size}</div>
                    <div class="cart-item-price">${formatPrice(item.price)}</div>
                    <div class="cart-item-controls">
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.size}, -1)">−</button>
                        <span class="quantity-display">${item.quantity}</span>
                        <button class="quantity-btn" onclick="updateQuantity(${item.id}, ${item.size}, 1)">+</button>
                        <button class="remove-btn" onclick="removeFromCart(${item.id}, ${item.size})" aria-label="Xóa sản phẩm">🗑️</button>
                    </div>
                </div>
            </div>
        `).join('');
        
        if (cartFooter) cartFooter.classList.remove('hidden');
        if (cartTotalPrice) cartTotalPrice.textContent = formatPrice(totalPrice);
    }
}

function openCart() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    if (overlay) overlay.classList.remove('hidden');
    if (sidebar) sidebar.classList.remove('hidden');
}

function closeCart() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    if (overlay) overlay.classList.add('hidden');
    if (sidebar) sidebar.classList.add('hidden');
}