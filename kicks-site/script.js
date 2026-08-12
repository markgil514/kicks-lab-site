// ==========================================
// 1. АНИМАЦИЯ ПРИ ВХОДЕ В САЙТ (GSAP HERO)
// ==========================================
window.addEventListener('DOMContentLoaded', () => {
    gsap.from(".anim-hero", {
        duration: 1.2,
        y: 40,
        opacity: 0,
        stagger: 0.1,
        ease: "power4.out"
    });
});

// ==========================================
// 2. ДИНАМИЧНЫЙ CANVAS И СМЕНА ФОНА ПРИ СКРОЛЛЕ/ТАБАХ
// ==========================================
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let currentAccentColor = { r: 204, g: 255, b: 0 }; // #ccff00

const particles = Array.from({ length: 45 }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    size: Math.random() * 2.5 + 1,
    speedX: (Math.random() - 0.5) * 0.4,
    speedY: (Math.random() - 0.5) * 0.4,
    opacity: Math.random() * 0.5 + 0.1
}));

function renderCanvas() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        p.x += p.speedX;
        p.y += p.speedY;
        if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
        if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

        ctx.fillStyle = `rgba(${currentAccentColor.r}, ${currentAccentColor.g}, ${currentAccentColor.b}, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });
    requestAnimationFrame(renderCanvas);
}
renderCanvas();

// ==========================================
// 3. УПРУГИЕ КНОПКИ КАК ЖЕЛЕ (JELLY EFFECT)
// ==========================================
document.querySelectorAll('.jelly-btn').forEach(btn => {
    btn.addEventListener('mouseenter', () => {
        gsap.to(btn, { scaleX: 1.12, scaleY: 0.88, duration: 0.15, ease: "power2.out", onComplete: () => {
            gsap.to(btn, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "elastic.out(1.2, 0.4)" });
        }});
    });

    btn.addEventListener('click', () => {
        gsap.to(btn, { scaleX: 0.9, scaleY: 0.9, duration: 0.1, onComplete: () => {
            gsap.to(btn, { scaleX: 1, scaleY: 1, duration: 0.4, ease: "elastic.out(1.5, 0.3)" });
        }});
    });
});

// ==========================================
// 4. ПЕРЕКЛЮЧЕНИЕ СЕКЦИЙ И РЕАКЦИЯ ФОНА
// ==========================================
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');

navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        navTabs.forEach(t => t.classList.remove('active'));
        tabContents.forEach(c => c.classList.remove('active'));

        tab.classList.add('active');
        const target = tab.getAttribute('data-tab');
        const targetEl = document.getElementById(`tab-${target}`);
        targetEl.classList.add('active');

        // Меняем цвет неонового фона под тематику секции
        const colorHex = targetEl.getAttribute('data-bg-color') || '#ccff00';
        document.documentElement.style.setProperty('--accent', colorHex);
        document.documentElement.style.setProperty('--accent-glow', `${colorHex}55`);

        // Анимация захода секции
        gsap.fromTo(targetEl, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out" });
    });
});

// ==========================================
// 5. КАТАЛОГ И КОРЗИНА
// ==========================================
const PRODUCTS = [
    { id: 1, title: 'AIR DISCONNECT // 01', category: 'cyber', price: 280 },
    { id: 2, title: 'NEO RUNNER // 02', category: 'runner', price: 220 },
    { id: 3, title: 'CYBER STRIDE // X', category: 'cyber', price: 310 },
    { id: 4, title: 'GHOST SOLE // 09', category: 'lifestyle', price: 190 },
    { id: 5, title: 'VOLT MATRIX // R', category: 'runner', price: 260 },
    { id: 6, title: 'ACID PHANTOM // 00', category: 'cyber', price: 340 }
];

let cart = [];

function renderCatalog() {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    grid.innerHTML = PRODUCTS.map(p => `
        <div class="product-card">
            <div class="card-img-placeholder">❌ [DISCONNECT]</div>
            <div class="card-title">${p.title}</div>
            <div class="card-bottom">
                <div class="card-price">$${p.price}.00</div>
                <button class="btn jelly-btn" onclick="addToCart(${p.id})">В корзину</button>
            </div>
        </div>
    `).join('');
}
renderCatalog();

window.addToCart = function(id) {
    const p = PRODUCTS.find(x => x.id === id) || { id: 1, title: 'AIR DISCONNECT // 01', price: 280 };
    cart.push(p);
    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('modal-cart-count').innerText = cart.length;
    showToast(`${p.title} добавлен!`);
};

document.getElementById('buy-hero-btn').addEventListener('click', () => addToCart(1));

function showToast(msg) {
    const t = document.getElementById('toast');
    t.innerText = msg;
    t.classList.remove('hidden');
    setTimeout(() => t.classList.add('hidden'), 2000);
}

// Аккордеон FAQ
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', () => {
        item.classList.toggle('open');
    });
});

// Модалка
const cartModal = document.getElementById('cart-modal');
document.getElementById('open-cart-btn').addEventListener('click', () => cartModal.classList.remove('hidden'));
document.getElementById('close-cart-btn').addEventListener('click', () => cartModal.classList.add('hidden'));