const products = [
    {
        id: 1,
        name: "Premium Basmati Rice",
        category: "rice",
        price: 120,
        unit: "kg",
        image: "assets/rice.png",
        description: "Long-grain, aromatic basmati rice aged for 2 years for the perfect texture."
    },
    {
        id: 2,
        name: "Sona Masuri Rice",
        category: "rice",
        price: 65,
        unit: "kg",
        image: "assets/rice.png",
        description: "Lightweight and aromatic medium-grain rice, ideal for daily use."
    },
    {
        id: 3,
        name: "Toor Dal (Arhar)",
        category: "pulses",
        price: 160,
        unit: "kg",
        image: "assets/pulses.png",
        description: "Unpolished, protein-rich pigeon peas sourced from Maharashtra."
    },
    {
        id: 4,
        name: "Moong Dal",
        category: "pulses",
        price: 140,
        unit: "kg",
        image: "assets/pulses.png",
        description: "Easy to digest and highly nutritious yellow moong dal."
    },
    {
        id: 5,
        name: "Pearl Millet (Bajra)",
        category: "millets",
        price: 55,
        unit: "kg",
        image: "assets/millets.png",
        description: "Gluten-free nutrient-dense ancient grain."
    },
    {
        id: 6,
        name: "Finger Millet (Ragi)",
        category: "millets",
        price: 70,
        unit: "kg",
        image: "assets/millets.png",
        description: "Rich in calcium and fiber, perfect for a healthy diet."
    },
    {
        id: 7,
        name: "Soyabean",
        category: "pulses",
        price: 90,
        unit: "kg",
        image: "assets/soyabean.png",
        description: "High-protein unpolished soybeans sourced from Madhya Pradesh."
    },
    {
        id: 8,
        name: "Bengalgram (Kala Chana)",
        category: "pulses",
        price: 85,
        unit: "kg",
        image: "assets/bengalgram.png",
        description: "Protein-packed desi chickpeas, perfect for healthy snacks."
    },
    {
        id: 9,
        name: "Maize (Makka)",
        category: "millets",
        price: 45,
        unit: "kg",
        image: "assets/millets.png",
        description: "High-quality yellow maize kernels, rich in fiber and energy."
    }
];

function renderProducts(filter = "all") {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = '';

    const filtered = filter === "all" ? products : products.filter(p => p.category === filter);

    filtered.forEach(product => {
        const card = document.createElement('div');
        card.className = 'glass product-card';
        card.style.padding = '20px';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.gap = '15px';

        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}" style="width: 100%; border-radius: 12px;">
            <div style="flex-grow: 1;">
                <h3 style="margin-bottom: 5px;">${product.name}</h3>
                <p style="font-size: 0.9rem; color: #666;">${product.description}</p>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-size: 1.2rem; font-weight: 700; color: var(--primary);">₹${product.price}/${product.unit}</span>
                <button class="btn btn-primary" onclick="addToCart(${product.id})" style="padding: 8px 16px; font-size: 0.9rem;">
                    <i class="fas fa-cart-plus" style="margin-right: 8px;"></i> Add
                </button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function addToCart(id) {
    const product = products.find(p => p.id === id);
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();

    // Show a small notification (optional)
    alert(`${product.name} added to cart!`);
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = count;
}

// Filter logic
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        e.target.classList.add('active');
        renderProducts(e.target.dataset.filter);
    });
});

// Initial render
if (document.getElementById('product-grid')) {
    const urlParams = new URLSearchParams(window.location.search);
    const cat = urlParams.get('cat') || 'all';

    // Set active button
    const activeBtn = document.querySelector(`.filter-btn[data-filter="${cat}"]`);
    if (activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        activeBtn.classList.add('active');
    }

    renderProducts(cat);
    updateCartCount();
}
