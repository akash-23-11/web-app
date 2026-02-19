// Product Data
const products = [
    {
        id: 1,
        name: "MacBook Pro M2",
        price: 1299,
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 2,
        name: "Dell XPS 13",
        price: 999,
        image: "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 3,
        name: "HP Spectre x360",
        price: 1150,
        image: "https://images.unsplash.com/photo-1541807084-5c52b6b3adef?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    },
    {
        id: 4,
        name: "Lenovo ThinkPad",
        price: 850,
        image: "https://images.unsplash.com/photo-1588872657578-7efd1f1555ed?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=60"
    }
];

// Cart Array
let cart = [];

// 1. Render Products to HTML
const productList = document.getElementById('product-list');

function renderProducts() {
    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <span class="price">$${product.price}</span>
            <button class="btn" onclick="addToCart(${product.id})">Add to Cart</button>
        `;
        
        productList.appendChild(productCard);
    });
}

// 2. Add Item to Cart
function addToCart(id) {
    const product = products.find(p => p.id === id);
    const cartItem = cart.find(item => item.id === id);

    if (cartItem) {
        cartItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }
    
    updateCart();
}

// 3. Update Cart (Count & List)
function updateCart() {
    const cartCount = document.getElementById('cart-count');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');

    // Update Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    // Render Cart Items
    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<p>Your cart is empty.</p>';
        cartTotal.innerText = '0';
        return;
    }

    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <div>
                <h4>${item.name}</h4>
                <small>$${item.price} x ${item.quantity}</small>
            </div>
            <div>
                <strong>$${item.price * item.quantity}</strong>
            </div>
        </div>
    `).join('');

    // Calculate Total Price
    const totalPrice = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerText = totalPrice;
}

// 4. Toggle Cart Modal
function toggleCart() {
    const modal = document.getElementById('cart-modal');
    if (modal.style.display === 'block') {
        modal.style.display = 'none';
    } else {
        modal.style.display = 'block';
    }
}

// 5. Checkout Function
function checkout() {
    if (cart.length > 0) {
        alert('Thank you for your purchase! Total: $' + document.getElementById('cart-total').innerText);
        cart = [];
        updateCart();
        toggleCart();
    } else {
        alert('Cart is empty!');
    }
}

// Initialize
renderProducts();