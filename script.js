// ==================== 商品数据（模拟后端JSON数据） ====================
const productsData = [
    { id: 1, name: '华为 Mate 70 Pro 旗舰手机', category: '手机', price: 6999, originalPrice: 7999,
        stock: 120, image: './images/商品/华为 Mate 70 Pro 旗舰手机.png', badge: '新品',
        desc: '搭载麒麟芯片，6.8英寸OLED曲面屏，5000万像素徕卡三摄，支持卫星通信，88W超级快充。' },
    { id: 2, name: 'iPhone 16 Pro Max', category: '手机', price: 8999, originalPrice: 9999, stock: 85, 
        image:'./images/商品/iPhone 16 Pro Max.png',
        badge: '热卖',
        desc: 'A18 Pro芯片，钛金属机身，4800万像素主摄，支持USB-C，iOS 18系统，超长续航。' },
    { id: 3, name: '小米14 Ultra 影像旗舰', category: '手机', price: 5999, originalPrice: 6499, stock: 200,
        image: './images/商品/小米14 Ultra 影像旗舰.png', badge: '性价比',
        desc: '骁龙8 Gen3处理器，徕卡光学镜头，1英寸大底传感器，120W秒充，IP68防水。' },
    { id: 4, name: 'MacBook Pro 16英寸 M3 Max', category: '电脑', price: 19999, originalPrice: 21999, stock: 45,
        image: './images/商品/MacBook Pro 16英寸 M3 Max.png', badge: '旗舰',
        desc: 'M3 Max芯片，32GB内存，1TB SSD，Liquid Retina XDR显示屏，长达22小时电池续航。' },
    { id: 5, name: '联想 ThinkPad X1 Carbon', category: '电脑', price: 8999, originalPrice: 10999, stock: 60,
        image: './images/商品/联想 ThinkPad X1 Carbon.png', badge: '商务',
        desc: '第13代Intel酷睿i7，14英寸2.8K OLED屏，轻至1.12kg，军工级耐用品质。' },
    { id: 6, name: '华为 MateBook X Pro', category: '电脑', price: 7999, originalPrice: 8999, stock: 75, 
        image: './images/商品/华为 MateBook X Pro.png',
        badge: '轻薄',
        desc: '3.1K OLED原色屏，酷睿Ultra处理器，超级终端多屏协同，轻薄金属机身。' },
    { id: 7, name: '戴森 V15 无线吸尘器', category: '家电', price: 4990, originalPrice: 5990, stock: 90, 
        image: './images/商品/戴森 V15 无线吸尘器.png',
        badge: '高端',
        desc: '激光探测微尘，智能调节吸力，LCD屏实时显示，60分钟续航，整机过滤99.99%。' },
    { id: 8, name: '海尔 双开门智能冰箱', category: '家电', price: 3299, originalPrice: 4299, stock: 50, 
        image: './images/商品/海尔 双开门智能冰箱.png',
        badge: '智能',
        desc: '风冷无霜，双变频节能，智能温控，大容量500L，支持手机远程控制。' },
    { id: 9, name: '格力 变频冷暖空调 1.5匹', category: '家电', price: 2699, originalPrice: 3499, stock: 110,
        image: './images/商品/格力 变频冷暖空调 1.5匹.png', badge: '节能',
        desc: '新一级能效，自清洁技术，静音运行，智能WiFi控制，快速冷暖。' },
    { id: 10, name: 'Nike Air Jordan 1 复古篮球鞋', category: '服饰', price: 1299, originalPrice: 1699, stock: 150,
        image: './images/商品/Nike Air Jordan 1 复古篮球鞋.png', badge: '潮款', desc: '经典复刻配色，优质皮革鞋面，Air-Sole缓震，橡胶外底防滑耐磨。' },
    { id: 11, name: '加拿大鹅 羽绒服 经典款', category: '服饰', price: 8900, originalPrice: 11000, stock: 30,
        image: './images/商品/加拿大鹅 羽绒服 经典款.png', badge: '保暖',
        desc: '625蓬白鸭绒填充，防风防水面料，可拆卸毛领，极寒天气保暖保障。' },
    { id: 12, name: '三只松鼠 坚果礼盒 1888g', category: '食品', price: 168, originalPrice: 258, stock: 300,
        image: './images/商品/三只松鼠 坚果礼盒 1888g.png', badge: '超值',
        desc: '精选8种坚果组合，每日坚果搭配，独立小包装，年货送礼佳品。' },
    { id: 13, name: '茅台 飞天53度 酱香型白酒', category: '食品', price: 1499, originalPrice: 1999, stock: 20,
        image: './images/商品/茅台 飞天53度 酱香型白酒.png', badge: '精选', desc: '贵州茅台镇核心产区，传统酿造工艺，酱香突出，回味悠长。' },
    { id: 14, name: '三星 Galaxy Tab S9 Ultra', category: '电脑', price: 6999, originalPrice: 7999, stock: 55,
        image: './images/商品/三星 Galaxy Tab S9 Ultra.png', badge: '平板',
        desc: '14.6英寸Dynamic AMOLED屏，骁龙8 Gen2处理器，S Pen手写笔，防水防尘。' },
    { id: 15, name: 'OPPO Find X7 Ultra', category: '手机', price: 5499, originalPrice: 5999, stock: 95,
        image: './images/商品/OPPO Find X7 Ultra.png', badge: '拍照',
        desc: '双潜望四摄，哈苏影像，6.82英寸2K屏，骁龙8 Gen3，100W快充。' },
    { id: 16, name: '索尼 WH-1000XM5 降噪耳机', category: '手机', price: 2299, originalPrice: 2999, stock: 130,
        image: './images/商品/索尼 WH-1000XM5 降噪耳机.png', badge: '降噪',
        desc: '行业领先降噪技术，30小时续航，高解析度音频，舒适佩戴设计。' },
];

// ==================== 全局状态 ====================
let currentUser = null; // 当前登录用户
let cart = JSON.parse(localStorage.getItem('jingtao_cart') || '[]'); // 购物车
let orderHistory = JSON.parse(localStorage.getItem('jingtao_orders') || '[]'); // 订单历史
let currentSlide = 0;
let slideInterval = null;
let currentFilter = 'all';
let currentSearchQuery = '';
let detailProductId = null;

// ==================== 初始化 ====================
function init() {
    renderProducts();
    initCarousel();
    updateCartCount();
    // 尝试从localStorage恢复用户
    const savedUser = localStorage.getItem('jingtao_user');
    if (savedUser) {
        currentUser = JSON.parse(savedUser);
    }
    updatePersonalInfo();
    updateTopBar();
}

function updateTopBar() {
    const area = document.getElementById('topBarUserArea');
    if (!area) return;
    if (currentUser) {
        area.innerHTML = `
            <a href="#" onclick="showPersonalCenter()">👤 ${currentUser.username}</a>
            <a href="#" onclick="logout()">退出登录</a>
        `;
    } else {
        area.innerHTML = `
            <a href="#" onclick="showModal('login')">登录</a>
            <a href="#" onclick="showModal('register')">注册</a>
        `;
    }
}
// ==================== 轮播图 ====================
// ==================== 轮播图（无缝循环） ====================
let totalRealSlides = 4;       // 真实幻灯片数量
let totalSlides = totalRealSlides + 2;  // 含首尾克隆共6张
let isTransitioning = false;   // 防止在过渡中重复点击

function initCarousel() {
    const slidesContainer = document.getElementById('carouselSlides');
    // 初始化显示真实的第1张（索引为1）
    currentSlide = 1;
    // 创建圆点，只对应真实的4张
    const dotsContainer = document.getElementById('carouselDots');
    dotsContainer.innerHTML = '';
    for (let i = 0; i < totalRealSlides; i++) {
        const dot = document.createElement('span');
        dot.className = 'dot' + (i === 0 ? ' active' : '');
        dot.onclick = () => goToRealSlide(i);
        dotsContainer.appendChild(dot);
    }
    updateSlidePosition(false); // 无动画跳转
    startAutoSlide();
    
    // 监听过渡结束事件，实现无缝跳转
    slidesContainer.addEventListener('transitionend', function() {
        if (currentSlide === 0) {
            // 滑到了最前面的克隆片，无动画跳转到真实的最后一张
            currentSlide = totalRealSlides; // 4
            updateSlidePosition(false);
        } else if (currentSlide === totalSlides - 1) {
            // 滑到了最后面的克隆片，无动画跳转到真实的第一张
            currentSlide = 1;
            updateSlidePosition(false);
        }
        isTransitioning = false;
    });
}

function updateSlidePosition(animate = true) {
    const slides = document.getElementById('carouselSlides');
    if (!animate) {
        slides.style.transition = 'none';
    } else {
        slides.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
    }
    slides.style.transform = `translateX(-${currentSlide * 100}%)`;
    
    // 计算圆点真实索引
    let realIndex;
    if (currentSlide === 0) {
        realIndex = totalRealSlides - 1; // 克隆的最后一张 → 真实最后一张
    } else if (currentSlide === totalSlides - 1) {
        realIndex = 0;                   // 克隆的第一张 → 真实第一张
    } else {
        realIndex = currentSlide - 1;    // 正常索引减1 (currentSlide 1~4 → realIndex 0~3)
    }
    
    const dots = document.getElementById('carouselDots').children;
    for (let i = 0; i < dots.length; i++) {
        dots[i].classList.toggle('active', i === realIndex);
    }
}

// 跳转到真实索引对应的幻灯片（圆点点击时调用）
function goToRealSlide(realIndex) {
    if (isTransitioning) return;
    isTransitioning = true;
    currentSlide = realIndex + 1; // 真实索引转换为内部索引
    updateSlidePosition(true);
    resetAutoSlide();
}

// 内部跳转（左右按钮用）
function goToSlide(index) {
    if (isTransitioning) return;
    isTransitioning = true;
    currentSlide = index;
    updateSlidePosition(true);
    resetAutoSlide();
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoSlide() {
    slideInterval = setInterval(() => nextSlide(), 3500);
}

function resetAutoSlide() {
    clearInterval(slideInterval);
    startAutoSlide();
}

// ==================== 商品渲染 ====================
function getFilteredProducts() {
    let filtered = productsData;
    if (currentFilter !== 'all') {
        filtered = filtered.filter(p => p.category === currentFilter);
    }
    if (currentSearchQuery.trim()) {
        const q = currentSearchQuery.trim().toLowerCase();
        filtered = filtered.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.desc.toLowerCase().includes(q)
        );
    }
    return filtered;
}

function renderProducts() {
    const grid = document.getElementById('productGrid');
    const filtered = getFilteredProducts();
    const sectionTitle = document.getElementById('sectionTitle');

    if (currentSearchQuery.trim()) {
        sectionTitle.textContent = `🔍 搜索"${currentSearchQuery}"的结果（${filtered.length}件商品）`;
    } else if (currentFilter !== 'all') {
        sectionTitle.textContent = `📂 ${currentFilter}分类（${filtered.length}件商品）`;
    } else {
        sectionTitle.textContent = '🔥 热门推荐';
    }

    if (filtered.length === 0) {
        grid.innerHTML = `
        <div style="grid-column:1/-1;text-align:center;padding:60px;color:#999;">
            <span style="font-size:64px;display:block;">🔍</span>
            <p style="font-size:16px;margin-top:12px;">没有找到相关商品</p>
            <p style="font-size:13px;">试试其他关键词或分类吧~</p>
        </div>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
    <div class="product-card" onclick="showProductDetail(${p.id})">
    <div class="product-img">
        <img src="${p.image}" alt="${p.name}" style="width:100%; height:100%; object-fit:cover;">
        ${p.badge ? `<span class="badge">${p.badge}</span>` : ''}
    </div>
        <div class="product-info">
            <div class="product-name">${p.name}</div>
            <div class="product-price">
                <span class="yen">¥</span>${p.price}
                <span class="original">¥${p.originalPrice}</span>
            </div>
            <button class="btn-add-cart" onclick="event.stopPropagation();addToCart(${p.id})">
                🛒 加入购物车
            </button>
        </div>
    </div>
`).join('');
}

// ==================== 搜索 ====================
function handleSearch() {
    currentSearchQuery = document.getElementById('searchInput').value;
    currentFilter = 'all';
    // 更新导航激活状态
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    document.querySelector('.nav-links a[onclick*="all"]')?.classList.add('active');
    document.querySelectorAll('.sidebar-category .cat-item').forEach(c => c.classList.remove('active'));
    document.querySelector('.sidebar-category .cat-item[onclick*="all"]')?.classList.add('active');
    renderProducts();
    // 滚动到商品区
    document.getElementById('productGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ==================== 分类筛选 ====================
function filterByCategory(cat, el) {
    currentFilter = cat;
    currentSearchQuery = '';
    document.getElementById('searchInput').value = '';
    // 更新导航
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    if (el && el.tagName === 'A') el.classList.add('active');
    // 更新侧边栏
    document.querySelectorAll('.sidebar-category .cat-item').forEach(c => c.classList.remove('active'));
    const sidebarItem = document.querySelector(`.sidebar-category .cat-item[onclick*="'${cat}'"]`);
    if (sidebarItem) sidebarItem.classList.add('active');
    renderProducts();
    document.getElementById('productGrid').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function goHome() {
    currentFilter = 'all';
    currentSearchQuery = '';
    document.getElementById('searchInput').value = '';
    document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
    document.querySelector('.nav-links a[onclick*="all"]')?.classList.add('active');
    document.querySelectorAll('.sidebar-category .cat-item').forEach(c => c.classList.remove('active'));
    document.querySelector('.sidebar-category .cat-item[onclick*="all"]')?.classList.add('active');
    renderProducts();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// ==================== 购物车操作 ====================
function addToCart(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    const existing = cart.find(c => c.productId === productId);
    if (existing) {
        if (existing.quantity >= product.stock) {
            showToast('⚠️ 库存不足，无法继续添加');
            return;
        }
        existing.quantity += 1;
    } else {
        cart.push({ productId, quantity: 1 });
    }
    saveCart();
    updateCartCount();
    showToast(`✅ 已添加"${product.name}"到购物车`);
    // 动画效果
    animateAddToCart();
}

function addToCartFromDetail() {
    if (detailProductId) {
        addToCart(detailProductId);
        closeModal('productDetail');
    }
}

function removeFromCart(productId) {
    cart = cart.filter(c => c.productId !== productId);
    saveCart();
    updateCartCount();
    renderCartItems();
    showToast('已从购物车移除');
}

function updateCartQuantity(productId, delta) {
    const item = cart.find(c => c.productId === productId);
    if (!item) return;
    const product = productsData.find(p => p.id === productId);
    const newQty = item.quantity + delta;
    if (newQty <= 0) {
        removeFromCart(productId);
        return;
    }
    if (newQty > product.stock) {
        showToast('⚠️ 库存不足');
        return;
    }
    item.quantity = newQty;
    saveCart();
    updateCartCount();
    renderCartItems();
}

function clearCart() {
    if (cart.length === 0) return;
    if (confirm('确定要清空购物车吗？')) {
        cart = [];
        saveCart();
        updateCartCount();
        renderCartItems();
        showToast('购物车已清空');
    }
}

function saveCart() {
    localStorage.setItem('jingtao_cart', JSON.stringify(cart));
}

function updateCartCount() {
    const count = cart.reduce((sum, c) => sum + c.quantity, 0);
    const cartCountEl = document.getElementById('cartCount');
    if (cartCountEl) {
        cartCountEl.textContent = count;
        // 数量为 0 时隐藏气泡，大于 0 时显示
        cartCountEl.style.display = count > 0 ? 'inline-block' : 'none';
    }
    const btnCheckout = document.getElementById('btnCheckout');
    if (btnCheckout) btnCheckout.disabled = count === 0;
}

function getCartTotal() {
    return cart.reduce((sum, c) => {
        const product = productsData.find(p => p.id === c.productId);
        return sum + (product ? product.price * c.quantity : 0);
    }, 0);
}

function renderCartItems() {
    const container = document.getElementById('cartItemsList');
    if (cart.length === 0) {
        container.innerHTML = `
        <div class="cart-empty">
            <span class="empty-icon">🛒</span>
            <p>购物车是空的</p>
            <p style="font-size:12px;color:#bbb;">快去挑选心仪的商品吧~</p>
        </div>`;
    } else {
        container.innerHTML = cart.map(c => {
            const product = productsData.find(p => p.id === c.productId);
            if (!product) return '';
            return `
            <div class="cart-item">
                <div class="cart-item-img"><img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;"></div>
                <div class="cart-item-info">
                    <div class="cart-item-name">${product.name}</div>
                    <div class="cart-item-price">¥${product.price}</div>
                    <div class="qty-control">
                        <button onclick="updateCartQuantity(${c.productId}, -1)">−</button>
                        <span>${c.quantity}</span>
                        <button onclick="updateCartQuantity(${c.productId}, 1)">+</button>
                    </div>
                </div>
                <span class="cart-item-del" onclick="removeFromCart(${c.productId})">🗑️</span>
            </div>`;
        }).join('');
    }
    document.getElementById('cartTotalPrice').textContent = '¥' + getCartTotal().toFixed(2);
    updateCartCount();
}

function toggleCart() {
    const sidebar = document.getElementById('cartSidebar');
    const overlay = document.getElementById('cartOverlay');
    const isOpen = sidebar.classList.contains('open');
    if (isOpen) {
        sidebar.classList.remove('open');
        overlay.style.display = 'none';
    } else {
        renderCartItems();
        sidebar.classList.add('open');
        overlay.style.display = 'block';
    }
}

function animateAddToCart() {
    const cartBtn = document.querySelector('.cart-btn');
    cartBtn.style.transform = 'scale(1.3)';
    setTimeout(() => { cartBtn.style.transform = 'scale(1)'; }, 300);
}

// ==================== 结算 ====================
function goToCheckout() {
    if (cart.length === 0) {
        showToast('购物车为空，请先添加商品');
        return;
    }
    if (!currentUser) {
        showToast('请先登录后再结算');
        showModal('login');
        return;
    }
    // 关闭购物车侧边栏
    toggleCart();
    // 渲染结算内容
    const checkoutItems = document.getElementById('checkoutItems');
    checkoutItems.innerHTML = cart.map(c => {
        const product = productsData.find(p => p.id === c.productId);
        if (!product) return '';
        return `
        <div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #f0f0f0;">
            <img src="${product.image}" alt="${product.name}" style="width:40px; height:40px; object-fit:cover; border-radius:4px;">
            <span style="flex:1;font-size:13px;">${product.name} × ${c.quantity}</span>
            <span style="color:#e4393c;font-weight:700;">¥${(product.price * c.quantity).toFixed(2)}</span>
        </div>`;
    }).join('');
    document.getElementById('checkoutTotal').textContent = '¥' + getCartTotal().toFixed(2);
    document.getElementById('modalCheckout').style.display = 'flex';
}

function submitOrder() {
    const address = document.getElementById('checkoutAddress').value.trim();
    const phone = document.getElementById('checkoutPhone').value.trim();
    if (!address || !phone) {
        showToast('请填写收货地址和联系电话');
        return;
    }
    if (!/^1\d{10}$/.test(phone.replace(/\*/g, '1'))) {
        // 简单验证
    }
    const order = {
        id: Date.now(),
        items: [...cart],
        total: getCartTotal(),
        address,
        phone,
        remark: document.getElementById('checkoutRemark').value,
        time: new Date().toLocaleString(),
        userId: currentUser ? currentUser.username : 'guest',
    };
    orderHistory.unshift(order);
    localStorage.setItem('jingtao_orders', JSON.stringify(orderHistory));
    cart = [];
    saveCart();
    updateCartCount();
    renderCartItems();
    closeModal('checkout');
    updatePersonalInfo();
    showToast('🎉 订单提交成功！感谢您的购买');
}

// ==================== 商品详情 ====================
function showProductDetail(productId) {
    const product = productsData.find(p => p.id === productId);
    if (!product) return;
    detailProductId = productId;
    document.getElementById('detailIcon').innerHTML = `<img src="${product.image}" alt="${product.name}" style="width:100%;height:100%;object-fit:cover;">`;
    document.getElementById('detailName').textContent = product.name;
    document.getElementById('detailPrice').textContent = '¥' + product.price;
    document.getElementById('detailOriginal').textContent = '原价：¥' + product.originalPrice;
    document.getElementById('detailDesc').textContent = product.desc;
    document.getElementById('detailStock').textContent = product.stock + '件';
    document.getElementById('modalProductDetail').style.display = 'flex';
}

// ==================== 模态框 ====================
function showModal(type) {
    if (type === 'login') document.getElementById('modalLogin').style.display = 'flex';
    if (type === 'register') document.getElementById('modalRegister').style.display = 'flex';
    clearFormErrors();
}

function closeModal(type) {
    if (type === 'login') document.getElementById('modalLogin').style.display = 'none';
    if (type === 'register') document.getElementById('modalRegister').style.display = 'none';
    if (type === 'productDetail') document.getElementById('modalProductDetail').style.display = 'none';
    if (type === 'checkout') document.getElementById('modalCheckout').style.display = 'none';
    if (type === 'personal') document.getElementById('modalPersonal').style.display = 'none';
    clearFormErrors();
}

function clearFormErrors() {
    document.querySelectorAll('.error-msg').forEach(el => el.textContent = '');
}

// ==================== 登录注册验证 ====================
function handleLogin(e) {
    e.preventDefault();
    clearFormErrors();
    const username = document.getElementById('loginUser').value.trim();
    const password = document.getElementById('loginPass').value;
    let valid = true;

    if (!username) {
        document.getElementById('loginUserError').textContent = '请输入用户名或邮箱';
        valid = false;
    }
    if (!password || password.length < 6) {
        document.getElementById('loginPassError').textContent = '密码至少6位';
        valid = false;
    }
    if (!valid) return;

    // 模拟登录验证（实际项目中通过Ajax请求后端）
    const registeredUsers = JSON.parse(localStorage.getItem('jingtao_users') || '[]');
    const user = registeredUsers.find(u => u.username === username || u.email === username);
    if (!user) {
        document.getElementById('loginUserError').textContent = '用户不存在，请先注册';
        return;
    }
    if (user.password !== password) {
        document.getElementById('loginPassError').textContent = '密码错误';
        return;
    }
    currentUser = user;
    localStorage.setItem('jingtao_user', JSON.stringify(user));
    closeModal('login');
    updateTopBar(); 
    updatePersonalInfo();
    showToast('✅ 登录成功，欢迎回来！');
    document.getElementById('loginForm').reset();
}

function handleRegister(e) {
    e.preventDefault();
    clearFormErrors();
    const username = document.getElementById('regUser').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPass').value;
    const passConfirm = document.getElementById('regPassConfirm').value;
    let valid = true;

    // 用户名验证
    if ( username.length > 16) {
        document.getElementById('regUserError').textContent = '用户名需小于16位';
        valid = false;
    } else if (!username.trim()) {
        document.getElementById('regUserError').textContent = '用户名不能为纯空格';
        valid = false;
    }
    // 邮箱验证
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById('regEmailError').textContent = '请输入有效的邮箱地址';
        valid = false;
    }
    // 密码验证
    if (password.length < 6) {
        document.getElementById('regPassError').textContent = '密码长度至少6位';
        valid = false;
    }
    // 确认密码
    if (password !== passConfirm) {
        document.getElementById('regPassConfirmError').textContent = '两次输入的密码不一致';
        valid = false;
    }
    if (!valid) return;

    // 检查用户是否已存在
    const registeredUsers = JSON.parse(localStorage.getItem('jingtao_users') || '[]');
    if (registeredUsers.find(u => u.username === username)) {
        document.getElementById('regUserError').textContent = '该用户名已被注册';
        return;
    }
    if (registeredUsers.find(u => u.email === email)) {
        document.getElementById('regEmailError').textContent = '该邮箱已被注册';
        return;
    }

    const newUser = { username, email, password, registerTime: new Date().toLocaleString() };
    registeredUsers.push(newUser);
    localStorage.setItem('jingtao_users', JSON.stringify(registeredUsers));
    currentUser = newUser;
    localStorage.setItem('jingtao_user', JSON.stringify(newUser));
    closeModal('register');
    updateTopBar();
    updatePersonalInfo();
    showToast('🎉 注册成功！已自动登录');
    document.getElementById('registerForm').reset();
}

function logout() {
    currentUser = null;
    localStorage.removeItem('jingtao_user');
    closeModal('personal');
    updateTopBar();
    updatePersonalInfo();
    showToast('已退出登录');
}

function showPersonalCenter() {
    updatePersonalInfo();
    document.getElementById('modalPersonal').style.display = 'flex';
}

function updatePersonalInfo() {
    const nameEl = document.getElementById('personalName');
    const orderCountEl = document.getElementById('orderCount');
    const emailEl = document.getElementById('personalEmail');
    const phoneEl = document.getElementById('personalPhone');
    const addressEl = document.getElementById('personalAddress');
    const timeEl = document.getElementById('personalRegisterTime');

    if (currentUser) {
        nameEl.textContent = '用户：' + currentUser.username;
        const userOrders = orderHistory.filter(o => o.userId === currentUser.username);
        if (orderCountEl) orderCountEl.textContent = userOrders.length;

        // 动态填充邮箱、注册时间
        if (emailEl) emailEl.textContent = currentUser.email || '未填写';
        if (timeEl) timeEl.textContent = currentUser.registerTime || '未知';
        // 手机和地址暂时未存储，保持默认
        if (phoneEl) phoneEl.textContent = '未设置';
        if (addressEl) addressEl.textContent = '未设置';
    } else {
        nameEl.textContent = '用户：未登录';
        if (orderCountEl) orderCountEl.textContent = '0';
        if (emailEl) emailEl.textContent = '请先登录';
        if (phoneEl) phoneEl.textContent = '-';
        if (addressEl) addressEl.textContent = '-';
        if (timeEl) timeEl.textContent = '-';
    }
}

// ==================== Toast ====================
function showToast(msg) {
    const container = document.getElementById('toastContainer');
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = msg;
    container.appendChild(toast);
    setTimeout(() => {
        if (toast.parentNode) toast.parentNode.removeChild(toast);
    }, 2500);
}

// ==================== 点击模态框外部关闭 ====================
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.style.display = 'none';
        clearFormErrors();
    }
});

// ==================== 键盘快捷键 ====================
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal-overlay').forEach(m => m.style.display = 'none');
        const cartSidebar = document.getElementById('cartSidebar');
        if (cartSidebar.classList.contains('open')) toggleCart();
        clearFormErrors();
    }
});

// ==================== 清空数据 ====================
function resetAllData() {
    if (confirm('确定要清空所有本地数据吗？包括用户、购物车、订单记录。')) {
        localStorage.removeItem('jingtao_users');
        localStorage.removeItem('jingtao_cart');
        localStorage.removeItem('jingtao_orders');
        localStorage.removeItem('jingtao_user'); // 当前登录用户
        cart = [];
        orderHistory = [];
        currentUser = null;
        updateCartCount();
        updatePersonalInfo();
        updateTopBar();
        renderCartItems();
        showToast('✅ 所有本地数据已重置');
    }
}

// ==================== 启动应用 ====================
init();

console.log('🚀 京淘商城已就绪');
console.log('📌 学生：张三 | 学号：20240101001');
console.log('📋 功能：首页轮播图 | 搜索 | 分类 | 商品详情 | 购物车 | 登录注册 | 结算 | 个人中心');
console.log('💡 所有数据存储在localStorage中，可正常使用');
console.log('🛒 点击商品卡片查看详情，点击"加入购物车"快速添加');
console.log('👤 请先注册账号再体验完整购物流程');