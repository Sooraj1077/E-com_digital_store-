let currentEmail = '';
let verificationCode = '';
let verificationAttempts = 0;
const MAX_VERIFICATION_ATTEMPTS = 3;

const authContainer = document.getElementById('auth-container');
const mainContent = document.getElementById('main-content');
const emailLoginForm = document.getElementById('email-form');
const signupForm = document.getElementById('signup-form');
const verificationForm = document.getElementById('verification-form');
const loginToggle = document.getElementById('login-toggle');
const signupToggle = document.getElementById('signup-toggle');
const resendCode = document.getElementById('resend-code');
const verificationEmailSpan = document.getElementById('verification-email');


document.addEventListener('DOMContentLoaded', () => {
    showAuthContainer();
});


loginToggle.addEventListener('click', (e) => {
    e.preventDefault();
    signupForm.style.display = 'none';
    emailLoginForm.style.display = 'block';
});

signupToggle.addEventListener('click', (e) => {
    e.preventDefault();
    emailLoginForm.style.display = 'none';
    signupForm.style.display = 'block';
});


emailLoginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentEmail = document.getElementById('login-email').value.trim();
    if (!currentEmail) {
        alert('Please enter a valid email address');
        return;
    }
    showVerificationForm(currentEmail);
});


signupForm.addEventListener('submit', (e) => {
    e.preventDefault();
    currentEmail = document.getElementById('signup-email').value.trim();
    if (!currentEmail) {
        alert('Please enter a valid email address');
        return;
    }
    showVerificationForm(currentEmail);
});


verificationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const enteredCode = document.getElementById('verification-code').value.trim();
    
    if (verificationAttempts >= MAX_VERIFICATION_ATTEMPTS) {
        alert('Too many attempts. Please request a new verification code.');
        return;
    }
    
    if (enteredCode === verificationCode) {
        showMainContent();
    } else {
        verificationAttempts++;
        const remainingAttempts = MAX_VERIFICATION_ATTEMPTS - verificationAttempts;
        alert(`Invalid verification code. ${remainingAttempts > 0 ? 
              `You have ${remainingAttempts} attempt(s) remaining.` : 
              'No attempts remaining. Please request a new code.'}`);
    }
});


resendCode.addEventListener('click', (e) => {
    e.preventDefault();
    if (currentEmail) {
        sendVerificationCode(currentEmail);
        verificationAttempts = 0;
        alert('New verification code sent!');
    }
});

function showVerificationForm(email) {
    emailLoginForm.style.display = 'none';
    signupForm.style.display = 'none';
    verificationForm.style.display = 'block';
    verificationEmailSpan.textContent = email;
    sendVerificationCode(email);
}

function sendVerificationCode(email) {
    verificationCode = Math.floor(100000 + Math.random() * 900000).toString();
    console.log(`Verification code for ${email}: ${verificationCode}`);
    alert(`A verification code has been sent to ${email}. For this demo, the code is: ${verificationCode}`);
}

function showMainContent() {
    authContainer.style.display = 'none';
    mainContent.style.display = 'block';
    initializeEcommerce();
}

function showAuthContainer() {
    authContainer.style.display = 'block';
    mainContent.style.display = 'none';
    emailLoginForm.style.display = 'block';
    signupForm.style.display = 'none';
    verificationForm.style.display = 'none';
    document.getElementById('login-email').value = '';
    document.getElementById('signup-email').value = '';
    document.getElementById('verification-code').value = '';
    verificationAttempts = 0;
}

function initializeEcommerce() {
    let products = [
        {
            id: 1,
            name: "Premium WordPress Theme",
            description: "Fully responsive WordPress theme with multiple layouts and customization options.",
            price: 49.99,
            icon: "fab fa-wordpress"
        },
        {
            id: 2,
            name: "eBook: Web Design Guide",
            description: "Comprehensive guide to modern web design principles and techniques.",
            price: 19.99,
            icon: "fas fa-book"
        },
        {
            id: 3,
            name: "UI Kit Bundle",
            description: "Collection of 50+ UI components for Figma, Sketch and Adobe XD.",
            price: 29.99,
            icon: "fas fa-paint-brush"
        },
        {
            id: 4,
            name: "JavaScript Course",
            description: "Complete JavaScript course from beginner to advanced concepts.",
            price: 99.99,
            icon: "fab fa-js"
        },
        {
            id: 5,
            name: "Stock Photo Pack",
            description: "100 high-resolution professional stock photos for commercial use.",
            price: 24.99,
            icon: "fas fa-camera"
        },
        {
            id: 6,
            name: "Music Production Kit",
            description: "Royalty-free loops and samples for music producers.",
            price: 39.99,
            icon: "fas fa-music"
        }
    ];

    let cart = [];
    const productGrid = document.getElementById('product-grid');
    const cartIcon = document.querySelector('.cart-icon');
    const cartModal = document.getElementById('cart-modal');
    const closeCart = document.querySelector('.close-cart');
    const cartItemsContainer = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    const cartCount = document.querySelector('.cart-count');
    const checkoutBtn = document.querySelector('.checkout-btn');
    const checkoutModal = document.getElementById('checkout-modal');
    const closeCheckout = document.querySelector('.close-checkout');
    const checkoutForm = document.getElementById('checkout-form');
    const uploadForm = document.getElementById('upload-form');

   
    function displayProducts() {
        productGrid.innerHTML = '';
        products.forEach(product => {
            const productCard = document.createElement('div');
            productCard.className = 'product-card';
            productCard.innerHTML = `
                <div class="product-image">
                    <i class="${product.icon}"></i>
                </div>
                <div class="product-info">
                    <h3>${product.name}</h3>
                    <p>${product.description}</p>
                    <div class="product-price">
                        <span class="price">RE${product.price.toFixed(2)}</span>
                        <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
                    </div>
                </div>
            `;
            productGrid.appendChild(productCard);
        });

        document.querySelectorAll('.add-to-cart').forEach(button => {
            button.addEventListener('click', addToCart);
        });
    }

   
    function addToCart(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const product = products.find(p => p.id === productId);
        
        const existingItem = cart.find(item => item.id === productId);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({
                ...product,
                quantity: 1
            });
        }
        
        updateCart();
        showCartNotification();
    }

    function updateCart() {
        const totalItems = cart.reduce((total, item) => total + item.quantity, 0);
        cartCount.textContent = totalItems;

        cartItemsContainer.innerHTML = '';
        let totalPrice = 0;
        
        cart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            totalPrice += itemTotal;
            
            const cartItem = document.createElement('div');
            cartItem.className = 'cart-item';
            cartItem.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-image">
                        <i class="${item.icon}"></i>
                    </div>
                    <div>
                        <div class="cart-item-name">${item.name}</div>
                        <div>RE${item.price.toFixed(2)} x ${item.quantity}</div>
                    </div>
                </div>
                <div>
                    <span class="cart-item-price">RE${itemTotal.toFixed(2)}</span>
                    <button class="remove-item" data-id="${item.id}">&times;</button>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
        
        cartTotal.textContent = `RE${totalPrice.toFixed(2)}`;
        
        document.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', removeFromCart);
        });
    }

    function removeFromCart(e) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        cart = cart.filter(item => item.id !== productId);
        updateCart();
    }

   
    function showCartNotification() {
        cartCount.style.transform = 'scale(1.2)';
        setTimeout(() => {
            cartCount.style.transform = 'scale(1)';
        }, 300);
    }

    
    function checkout() {
        alert('Thank you for your purchase! Your total was RE' + 
              cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2));
        cart = [];
        updateCart();
        cartModal.style.display = 'none';
    }


    function uploadProduct(e) {
        e.preventDefault();
        
        const newProduct = {
            id: products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1,
            name: document.getElementById('upload-name').value,
            description: document.getElementById('upload-description').value,
            price: parseFloat(document.getElementById('upload-price').value),
            icon: document.getElementById('upload-icon').value
        };
        
        products.push(newProduct);
        displayProducts();
        
        alert(`Product "${newProduct.name}" added successfully!`);
        uploadForm.reset();
    }

   
    cartIcon.addEventListener('click', () => {
        cartModal.style.display = 'flex';
    });

    closeCart.addEventListener('click', () => {
        cartModal.style.display = 'none';
    });

    checkoutBtn.addEventListener('click', () => {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        cartModal.style.display = 'none';
        checkoutModal.style.display = 'flex';
    });

    closeCheckout.addEventListener('click', () => {
        checkoutModal.style.display = 'none';
    });

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();
        checkout();
        checkoutModal.style.display = 'none';
    });

    uploadForm.addEventListener('submit', uploadProduct);

    window.addEventListener('click', (e) => {
        if (e.target === cartModal) {
            cartModal.style.display = 'none';
        }
        if (e.target === checkoutModal) {
            checkoutModal.style.display = 'none';
        }
    });

    displayProducts();
    updateCart();
}