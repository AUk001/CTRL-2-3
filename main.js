
const products = [
    { id: 1, name: "Наушники", price: 2000, rating: "* 4.5", description: "Хороший звук", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300" },
    { id: 2, name: "Часы", price: 4000, rating: "* 4.2", description: "Показывают время", image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300" },
    { id: 3, name: "Мышка", price: 1500, rating: "* 4.7", description: "Удобная для руки", image: "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=300" },
    { id: 4, name: "Клавиатура", price: 3000, rating: "* 4.8", description: "Светится в темноте", image: "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=300" },
    { id: 5, name: "Рюкзак", price: 2500, rating: "* 4.4", description: "Вместительный", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=300" },
    { id: 6, name: "Колонка", price: 3500, rating: "* 4.6", description: "Громкая", image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=300" },
    { id: 7, name: "Лампа", price: 1000, rating: "* 4.1", description: "Яркий свет", image: "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=300" },
    { id: 8, name: "Повербанк", price: 1800, rating: "* 4.3", description: "Быстро заряжает", image: "https://images.unsplash.com/photo-1609592424109-dd9892f1b17c?w=300" },
    { id: 9, name: "Термос", price: 1200, rating: "* 4.5", description: "Держит тепло", image: "https://images.unsplash.com/photo-1577937927133-66ef06acdf18?w=300" }
];

let cart = JSON.parse(localStorage.getItem('cart')) ;

function showPage(pageName) {
    if (pageName === 'main') {
        document.getElementById('main-page').classList.add('active');
        document.getElementById('cart-page').classList.remove('active');
    } else {
        document.getElementById('main-page').classList.remove('active');
        document.getElementById('cart-page').classList.add('active');
    }
}

function renderProducts() {
    const listDiv = document.getElementById('products-list');
    listDiv.innerHTML = ''; 

    products.forEach(product => {
        const isInCart = cart.some(item => item.id === product.id);

        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.image}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p>Рейтинг: ${product.rating}</p>
            <p class="price">${product.price} сом.</p>
            <button onclick="toggleProduct(${product.id})">
                ${isInCart ? 'Убрать из корзины' : 'В корзину'}
            </button>
        `;
        listDiv.appendChild(card);
    });
}

function toggleProduct(id) {
    const index = cart.findIndex(item => item.id === id);

    if (index === -1) {
        const foundProduct = products.find(p => p.id === id);
        cart.push(foundProduct);
    } 

    renderProducts();
}

function renderCart() {
    const cartDiv = document.getElementById('cart-list');
    cartDiv.innerHTML = '';
    let totalPrice = 0;
    cart.forEach(product => {
        totalPrice += product.price; 
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <h3>${product.name}</h3>
            <p class="price">${product.price} сом.</p>
            <button onclick="toggleProduct(${product.id}); renderCart();">Удалить</button>
        `;
        cartDiv.appendChild(card);
    });

    document.getElementById('cart-count').innerText = cart.length;
    document.getElementById('cart-total').innerText = totalPrice;
}

function buyAction() {
    if (cart.length === 0) {
        alert("Корзина пуста!");
        return;
    }
    alert("Успешно куплено");
    cart = []; 
    localStorage.setItem('cart', JSON.stringify(cart)); 
    renderCart(); 
    renderProducts(); 
}
renderProducts();