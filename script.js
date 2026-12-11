// script.js - Client-side logic for the storefront.
// In full system, this interacts with AI agents via APIs.

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('store-name').textContent = CONFIG.storeName;
    document.querySelector('.hero h2').textContent = CONFIG.tagline;

    const grid = document.getElementById('product-grid');
    CONFIG.products.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        const freeBadge = product.free ? '<span style="color:green;">FREE SAMPLE</span>' : '<span style="color:#ff6b6b;">PREMIUM</span>';
        card.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>${product.description}</p>
            <p><strong>$${product.price}</strong> ${freeBadge}</p>
            <button class="cta" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        grid.appendChild(card);
    });
});

let cart = JSON.parse(localStorage.getItem('cart') || '[]');

function addToCart(id) {
    const product = CONFIG.products.find(p => p.id === id);
    if (!product) return;
    if (!product.free && !localStorage.getItem('premium')) {
        alert('This is a premium product. Unlock Premium to access!');
        return;
    }
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(`${product.name} added to cart! (Simulated - full checkout in future modules)`);
}

function unlockPremium() {
    // Simulated payment - in production integrate Stripe
    if (confirm(`Unlock Premium for $${CONFIG.premiumPrice}/mo? (Simulation - no real charge)`)) {
        localStorage.setItem('premium', 'true');
        alert('Premium unlocked! Refresh to see full access. In real system, agents handle billing.');
        location.reload();
    }
}

// Simple paywall check on load
if (localStorage.getItem('premium')) {
    console.log('Premium user detected. Full agent features available in future.');
}
