function renderCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cart-items');
    const summary = document.getElementById('cart-summary');

    if (cart.length === 0) {
        container.innerHTML = '<div style="grid-column: 1/-1; text-align: center; padding: 50px;"><i class="fas fa-shopping-basket" style="font-size: 3rem; color: #ccc; margin-bottom: 20px;"></i><p>Your cart is empty.</p><a href="catalog.html" class="btn btn-primary" style="margin-top: 20px;">Go Shopping</a></div>';
        summary.style.display = 'none';
        return;
    }

    summary.style.display = 'block';
    container.innerHTML = '';

    let subtotal = 0;

    cart.forEach(item => {
        const total = item.price * item.quantity;
        subtotal += total;

        const row = document.createElement('div');
        row.className = 'glass';
        row.style.padding = '20px';
        row.style.display = 'flex';
        row.style.alignItems = 'center';
        row.style.justifyContent = 'space-between';
        row.style.marginBottom = '20px';

        row.innerHTML = `
            <div style="display: flex; align-items: center; gap: 20px;">
                <img src="${item.image}" alt="${item.name}" style="width: 80px; border-radius: 8px;">
                <div>
                    <h4>${item.name}</h4>
                    <p style="color: var(--primary); font-weight: 600;">₹${item.price}/${item.unit}</p>
                </div>
            </div>
            <div style="display: flex; align-items: center; gap: 15px;">
                <div style="display: flex; align-items: center; border: 1px solid #ddd; border-radius: 20px; padding: 5px 15px;">
                    <button onclick="changeQuantity(${item.id}, -1)" style="border: none; background: none; cursor: pointer;"><i class="fas fa-minus"></i></button>
                    <span style="margin: 0 15px; font-weight: 600;">${item.quantity}</span>
                    <button onclick="changeQuantity(${item.id}, 1)" style="border: none; background: none; cursor: pointer;"><i class="fas fa-plus"></i></button>
                </div>
                <p style="font-weight: 700; min-width: 80px; text-align: right;">₹${total}</p>
                <button onclick="removeItem(${item.id})" style="border: none; background: none; color: #ff4444; cursor: pointer; margin-left: 10px;"><i class="fas fa-trash"></i></button>
            </div>
        `;
        container.appendChild(row);
    });

    document.getElementById('subtotal').textContent = `₹${subtotal}`;
    const shipping = subtotal > 500 ? 0 : 50;
    document.getElementById('shipping').textContent = shipping === 0 ? 'FREE' : `₹${shipping}`;
    document.getElementById('total').textContent = `₹${subtotal + shipping}`;
}

function changeQuantity(id, delta) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            cart = cart.filter(i => i.id !== id);
        }
        localStorage.setItem('cart', JSON.stringify(cart));
        renderCart();
        updateCartCount();
    }
}

function removeItem(id) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(i => i.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    updateCartCount();
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countEl = document.getElementById('cart-count');
    if (countEl) countEl.textContent = count;
}

function checkout() {
    alert('Thank you for your order! Redirecting to payment...');
    // In a real app, this would redirect to a payment gateway
    window.location.href = 'payment.html';
}

// Initial render
if (document.getElementById('cart-items')) {
    renderCart();
    updateCartCount();
}
