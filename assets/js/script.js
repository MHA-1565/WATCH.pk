// Mobile menu toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');
if (menuToggle) menuToggle.addEventListener('click', () => navLinks.classList.toggle('active'));

// Cart system with localStorage
let cart = JSON.parse(localStorage.getItem('watchCart')) || [];
updateCartCount();

document.querySelectorAll('.add-cart').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.product-card');
        const watch = {
            name: card.querySelector('h3').textContent,
            brand: card.querySelector('.brand').textContent,
            price: card.querySelector('.price').textContent,
            img: card.querySelector('img').src
        };
        cart.push(watch);
        localStorage.setItem('watchCart', JSON.stringify(cart));
        updateCartCount();
        
        btn.innerHTML = 'Added! ✅';
        btn.style.background = 'linear-gradient(45deg, #10b981, #059669)';
        setTimeout(() => {
            btn.innerHTML = 'Add to Cart';
            btn.style.background = '';
        }, 2000);
    });
});

function updateCartCount() {
    document.querySelectorAll('#cart-count').forEach(count => {
        count.textContent = cart.length;
    });
}

// Contact form
document.querySelector('.contact-form')?.addEventListener('submit', e => {
    e.preventDefault();
    alert('Aap ka message bhej diya gaya! Hum jald reply karenge. 📧');
    e.target.reset();
});

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
        e.preventDefault();
        document.querySelector(link.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
    });
});
// Product Detail Page Functionality
if (document.querySelector('.main-image')) {
    // Image thumbnails
    document.querySelectorAll('.thumbnails img').forEach(thumb => {
        thumb.addEventListener('click', () => {
            document.querySelector('.main-image').src = thumb.src;
            document.querySelectorAll('.thumbnails img').forEach(t => t.classList.remove('active'));
            thumb.classList.add('active');
        });
    });

    // Quantity controls
    const qtyMinus = document.querySelector('.qty-minus');
    const qtyPlus = document.querySelector('.qty-plus');
    const qtyInput = document.querySelector('.qty-input');
    
    qtyMinus.addEventListener('click', () => {
        let qty = parseInt(qtyInput.value);
        if (qty > 1) qtyInput.value = qty - 1;
    });
    
    qtyPlus.addEventListener('click', () => {
        let qty = parseInt(qtyInput.value);
        if (qty < 10) qtyInput.value = qty + 1;
    });

    // Buy Now button
    document.querySelector('.buy-now-btn').addEventListener('click', () => {
        const product = {
            name: document.querySelector('.product-title').textContent,
            brand: document.querySelector('.product-brand').textContent,
            price: document.querySelector('.product-price-detail').textContent,
            qty: parseInt(qtyInput.value),
            img: document.querySelector('.main-image').src
        };
        
        // Add to cart with quantity
        let cart = JSON.parse(localStorage.getItem('watchCart')) || [];
        cart.push(product);
        localStorage.setItem('watchCart', JSON.stringify(cart));
        updateCartCount();
        
        alert(`✅ ${product.qty} x ${product.name} added to cart!\nTotal: ${product.qty * 12500} Rs\nContinue shopping or go to cart.`);
    });
}
