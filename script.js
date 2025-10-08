// Cart state management
let cart = [];

// Cart functions
function addToCart(product, quantity, size = null, color = null) {
    const cartItem = {
        id: Date.now(), // Simple ID generation
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: quantity,
        size: size,
        color: color,
        total: product.price * quantity
    };
    
    cart.push(cartItem);
    updateCartUI();
    saveCartToStorage();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => item.id !== itemId);
    updateCartUI();
    saveCartToStorage();
}

function updateCartQuantity(itemId, newQuantity) {
    const item = cart.find(item => item.id === itemId);
    if (item) {
        item.quantity = newQuantity;
        item.total = item.price * newQuantity;
        updateCartUI();
        saveCartToStorage();
    }
}

function updateCartUI() {
    const cartCount = document.getElementById('cart-count');
    const cartBadge = document.getElementById('cart-badge');
    const cartItemsContainer = document.getElementById('cart-items-container');
    const emptyCartMessage = document.getElementById('empty-cart-message');
    const cartSummary = document.getElementById('cart-summary');
    const cartSubtotal = document.getElementById('cart-subtotal');
    const cartTotal = document.getElementById('cart-total');
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    if (cartCount) cartCount.textContent = totalItems;
    
    // Update cart badge
    if (cartBadge) {
        if (totalItems > 0) {
            cartBadge.textContent = totalItems;
            cartBadge.classList.remove('hidden');
        } else {
            cartBadge.classList.add('hidden');
        }
    }
    
    // Update cart items display
    if (cartItemsContainer && emptyCartMessage && cartSummary) {
        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartSummary.classList.add('hidden');
            // Clear any existing cart items
            const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
            existingItems.forEach(item => item.remove());
        } else {
            emptyCartMessage.style.display = 'none';
            cartSummary.classList.remove('hidden');
            
            // Clear existing items
            const existingItems = cartItemsContainer.querySelectorAll('.cart-item');
            existingItems.forEach(item => item.remove());
            
            // Add cart items
            cart.forEach(item => {
                const cartItemElement = createCartItemElement(item);
                cartItemsContainer.appendChild(cartItemElement);
            });
            
            // Update totals
            const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
            if (cartSubtotal) cartSubtotal.textContent = `$${subtotal.toFixed(2)}`;
            if (cartTotal) cartTotal.textContent = `$${subtotal.toFixed(2)}`;
        }
    }
}

function createCartItemElement(item) {
    const cartItemDiv = document.createElement('div');
    cartItemDiv.className = 'cart-item flex space-x-4 p-4 bg-gray-800 rounded-lg';
    
    cartItemDiv.innerHTML = `
        <img src="${item.image}" alt="${item.name}" class="w-16 h-16 object-cover rounded">
        <div class="flex-1">
            <h4 class="font-bold text-white">${item.name}</h4>
            ${item.size ? `<p class="text-gray-400 text-sm">Size: ${item.size}</p>` : ''}
            ${item.color ? `<p class="text-gray-400 text-sm">Color: ${item.color}</p>` : ''}
            <div class="flex justify-between items-center mt-2">
                <span class="text-pink-400 font-bold">$${item.price.toFixed(2)}</span>
                <div class="flex items-center space-x-2">
                    <button class="decrease-qty text-gray-400 hover:text-white" data-id="${item.id}">
                        <i data-feather="minus" class="w-4 h-4"></i>
                    </button>
                    <span class="text-white">${item.quantity}</span>
                    <button class="increase-qty text-gray-400 hover:text-white" data-id="${item.id}">
                        <i data-feather="plus" class="w-4 h-4"></i>
                    </button>
                    <button class="remove-item text-red-400 hover:text-red-300 ml-2" data-id="${item.id}">
                        <i data-feather="trash-2" class="w-4 h-4"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
    
    // Add event listeners for quantity controls
    const decreaseBtn = cartItemDiv.querySelector('.decrease-qty');
    const increaseBtn = cartItemDiv.querySelector('.increase-qty');
    const removeBtn = cartItemDiv.querySelector('.remove-item');
    
    decreaseBtn.addEventListener('click', () => {
        if (item.quantity > 1) {
            updateCartQuantity(item.id, item.quantity - 1);
        }
    });
    
    increaseBtn.addEventListener('click', () => {
        updateCartQuantity(item.id, item.quantity + 1);
    });
    
    removeBtn.addEventListener('click', () => {
        removeFromCart(item.id);
    });
    
    return cartItemDiv;
}

function saveCartToStorage() {
    localStorage.setItem('babyKCart', JSON.stringify(cart));
}

function loadCartFromStorage() {
    const savedCart = localStorage.getItem('babyKCart');
    if (savedCart) {
        cart = JSON.parse(savedCart);
        updateCartUI();
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    loadCartFromStorage();
    
    // Re-render feather icons after cart updates
    if (typeof feather !== 'undefined') {
        feather.replace();
    }
});

// Initialize Vanta.js background for bio page
function initBioBackground() {
    if (document.getElementById('vanta-bg') && typeof VANTA !== 'undefined' && VANTA.WAVES) {
        VANTA.WAVES({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0xff2ec6,
            shininess: 50.00,
            waveHeight: 15.00,
            waveSpeed: 0.80,
            zoom: 0.85
        });
    }
}

// Initialize Vanta.js background for index page
function initIndexBackground() {
    if (document.getElementById('vanta-bg') && typeof VANTA !== 'undefined' && VANTA.GLOBE) {
        VANTA.GLOBE({
            el: "#vanta-bg",
            mouseControls: true,
            touchControls: true,
            gyroControls: false,
            minHeight: 200.00,
            minWidth: 200.00,
            scale: 1.00,
            scaleMobile: 1.00,
            color: 0xff2ec6,
            backgroundColor: 0x0,
            size: 0.8
        });
    }
}

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', function() {
            const menu = document.getElementById('mobile-menu');
            menu.classList.toggle('hidden');
            
            // Change icon
            const icon = this.querySelector('i');
            if (menu.classList.contains('hidden')) {
                icon.setAttribute('data-feather', 'menu');
            } else {
                icon.setAttribute('data-feather', 'x');
            }
            feather.replace();
        });
    }

    // Smooth scroll for anchor links (index page) - only for valid internal anchors
    document.querySelectorAll('a[href^="#"]:not([href="#"]):not([target="_blank"]):not([href*="http"])').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            // Only prevent default if the target element exists on the page
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Marquee animation (works on all pages)
    const marqueeContent = document.querySelector('.marquee-content');
    if (marqueeContent) {
        const marqueeWidth = marqueeContent.scrollWidth;
        const duration = marqueeWidth / 50; // Adjust speed
        
        marqueeContent.style.animation = `marquee ${duration}s linear infinite`;
        
        // Add CSS for marquee
        const style = document.createElement('style');
        style.textContent = `
            @keyframes marquee {
                0% { transform: translateX(0); }
                100% { transform: translateX(-50%); }
            }
            .marquee-content {
                display: inline-block;
                animation: marquee 20s linear infinite;
            }
        `;
        document.head.appendChild(style);
    }

    // Fade in elements on scroll
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.classList.add('animate-fadeIn');
            }
        });
    }, { threshold: 0.1 });
    
    fadeElements.forEach(el => fadeInObserver.observe(el));

    // Initialize feather icons
    feather.replace();

    // Initialize appropriate background based on page
    if (window.location.pathname.includes('bio.html') || document.title.includes('About')) {
        initBioBackground();
    } else if (window.location.pathname.includes('merch.html')) {
        // Initialize NET background for merch page with better error handling
        if (document.getElementById('vanta-bg') && typeof VANTA !== 'undefined' && VANTA.NET) {
            try {
                VANTA.NET({
                    el: "#vanta-bg",
                    mouseControls: true,
                    touchControls: true,
                    gyroControls: false,
                    minHeight: 200.00,
                    minWidth: 200.00,
                    scale: 1.00,
                    scaleMobile: 1.00,
                    color: 0xff2ec6,
                    backgroundColor: 0x0,
                    points: 10.00,
                    maxDistance: 20.00,
                    spacing: 15.00
                });
            } catch (error) {
                console.log('Vanta.js NET initialization failed:', error);
                // Continue with the rest of the script even if Vanta fails
            }
        }
    } else {
        initIndexBackground();
    }

    // Add to Cart Modal Functionality
    const modal = document.getElementById('add-to-cart-modal');
    const closeModalBtn = document.getElementById('close-modal');
    const cancelModalBtn = document.getElementById('cancel-modal');
    const addToCartConfirmBtn = document.getElementById('add-to-cart-confirm');
    const quantityDisplay = document.getElementById('quantity-display');
    const decreaseQtyBtn = document.getElementById('decrease-qty');
    const increaseQtyBtn = document.getElementById('increase-qty');
    
    let currentProduct = {};
    let currentQuantity = 1;
    let selectedSize = '';
    let selectedColor = '';

    // Product data for different items
    const productData = {
        'neon-dreams-hoodie': {
            name: 'Neon Dreams Hoodie',
            description: 'Limited Edition',
            price: 79.99,
            image: 'http://static.photos/fashion/640x360/1',
            hasSize: true,
            hasColor: true
        },
        'electric-logo-tee': {
            name: 'Electric Logo Tee',
            description: 'Unisex Fit',
            price: 39.99,
            image: 'http://static.photos/fashion/640x360/2',
            hasSize: true,
            hasColor: true
        },
        'holographic-cap': {
            name: 'Holographic Cap',
            description: 'Adjustable',
            price: 29.99,
            image: 'http://static.photos/fashion/640x360/3',
            hasSize: false,
            hasColor: true
        },
        'baby-k-red': {
            name: 'Baby K Red',
            description: 'Premium Quality • Limited Edition',
            price: 49.99,
            image: 'assets/shirt1.JPG',
            hasSize: true,
            hasColor: false
        },
        'baby-k-black': {
            name: 'Baby K Black',
            description: 'Premium Quality • Limited Edition',
            price: 49.99,
            image: 'assets/shirt2.JPG',
            hasSize: true,
            hasColor: false
        }
    };

    // Function to open modal with product data
    function openModal(productKey) {
        const product = productData[productKey];
        if (!product) return;

        currentProduct = product;
        currentQuantity = 1;
        selectedSize = '';
        selectedColor = '';

        // Update modal content
        document.getElementById('modal-product-image').src = product.image;
        document.getElementById('modal-product-name').textContent = product.name;
        document.getElementById('modal-product-description').textContent = product.description;
        document.getElementById('modal-product-price').textContent = `$${product.price.toFixed(2)}`;
        document.getElementById('quantity-display').textContent = currentQuantity;
        document.getElementById('modal-total-price').textContent = `$${(product.price * currentQuantity).toFixed(2)}`;

        // Show/hide size and color options
        const sizeSelection = document.getElementById('size-selection');
        const colorSelection = document.getElementById('color-selection');
        
        if (product.hasSize) {
            sizeSelection.classList.remove('hidden');
            // Reset size selection
            document.querySelectorAll('.size-option').forEach(btn => {
                btn.classList.remove('border-pink-500', 'bg-pink-500');
                btn.classList.add('border-gray-600');
            });
        } else {
            sizeSelection.classList.add('hidden');
        }

        if (product.hasColor) {
            colorSelection.classList.remove('hidden');
            // Reset color selection
            document.querySelectorAll('.color-option').forEach(btn => {
                btn.classList.remove('border-pink-500');
                btn.classList.add('border-gray-600');
            });
        } else {
            colorSelection.classList.add('hidden');
        }

        // Show modal
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Function to close modal
    function closeModal() {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }

    // Function to update total price
    function updateTotalPrice() {
        const total = currentProduct.price * currentQuantity;
        document.getElementById('modal-total-price').textContent = `$${total.toFixed(2)}`;
    }

    // Event listeners for modal controls
    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }
    
    if (cancelModalBtn) {
        cancelModalBtn.addEventListener('click', closeModal);
    }

    // Quantity controls
    if (decreaseQtyBtn) {
        decreaseQtyBtn.addEventListener('click', function() {
            if (currentQuantity > 1) {
                currentQuantity--;
                quantityDisplay.textContent = currentQuantity;
                updateTotalPrice();
            }
        });
    }

    if (increaseQtyBtn) {
        increaseQtyBtn.addEventListener('click', function() {
            currentQuantity++;
            quantityDisplay.textContent = currentQuantity;
            updateTotalPrice();
        });
    }

    // Size selection
    document.querySelectorAll('.size-option').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove selection from all size buttons
            document.querySelectorAll('.size-option').forEach(b => {
                b.classList.remove('border-pink-500', 'bg-pink-500');
                b.classList.add('border-gray-600');
            });
            
            // Add selection to clicked button
            this.classList.remove('border-gray-600');
            this.classList.add('border-pink-500', 'bg-pink-500');
            selectedSize = this.dataset.size;
        });
    });

    // Color selection
    document.querySelectorAll('.color-option').forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove selection from all color buttons
            document.querySelectorAll('.color-option').forEach(b => {
                b.classList.remove('border-pink-500');
                b.classList.add('border-gray-600');
            });
            
            // Add selection to clicked button
            this.classList.remove('border-gray-600');
            this.classList.add('border-pink-500');
            selectedColor = this.dataset.color;
        });
    });

    // Add to cart confirmation
    if (addToCartConfirmBtn) {
        addToCartConfirmBtn.addEventListener('click', function() {
            // Validate selections
            if (currentProduct.hasSize && !selectedSize) {
                showErrorModal('Please select a size');
                return;
            }
            
            if (currentProduct.hasColor && !selectedColor) {
                showErrorModal('Please select a color');
                return;
            }

            // Add item to cart using the new cart management system
            addToCart(currentProduct, currentQuantity, selectedSize, selectedColor);

            // Show success message
            showSuccessModal(`Added ${currentQuantity} x ${currentProduct.name} to cart!`);
            
            // Close modal
            closeModal();
        });
    }

    // Ensure script continues even if Vanta.js fails
    console.log('Script loaded, current page:', window.location.pathname);
    
    // Use setTimeout to ensure DOM is fully loaded
    setTimeout(() => {
        const addToCartButtons = document.querySelectorAll('button');
        console.log('Found buttons:', addToCartButtons.length);
        
        addToCartButtons.forEach((btn, index) => {
            if (btn.textContent.trim() === '🛒 Add to Cart' || btn.textContent.trim() === 'Add to Cart') {
                btn.addEventListener('click', function(e) {
                    e.preventDefault();
                    
                    // Find the product container
                    const productContainer = this.closest('.group, .merch-item');
                    if (!productContainer) {
                        return;
                    }

                    // Get product name to determine product key
                    const productNameElement = productContainer.querySelector('h3');
                    if (!productNameElement) {
                        return;
                    }

                    const productName = productNameElement.textContent.trim();
                    
                    // Map product names to keys
                    const nameToKey = {
                        'Neon Dreams Hoodie': 'neon-dreams-hoodie',
                        'Electric Logo Tee': 'electric-logo-tee',
                        'Holographic Cap': 'holographic-cap',
                        'Baby K Red': 'baby-k-red',
                        'Baby K Black': 'baby-k-black'
                    };

                    const productKey = nameToKey[productName];
                    if (productKey) {
                        openModal(productKey);
                    }
                });
            }
        });
    }, 100);

    // Close modal when clicking outside
    modal?.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeModal();
        }
    });
});

// Success and Error Modal Functions
function showSuccessModal(message) {
    const successModal = document.getElementById('success-modal');
    const successMessage = document.getElementById('success-message');
    const successOkBtn = document.getElementById('success-ok-btn');
    
    if (successModal && successMessage) {
        successMessage.textContent = message;
        successModal.classList.remove('hidden');
        successModal.classList.add('flex');
        
        // Close modal when OK is clicked
        if (successOkBtn) {
            successOkBtn.onclick = function() {
                successModal.classList.add('hidden');
                successModal.classList.remove('flex');
            };
        }
        
        // Close modal when clicking outside
        successModal.onclick = function(e) {
            if (e.target === successModal) {
                successModal.classList.add('hidden');
                successModal.classList.remove('flex');
            }
        };
    }
}

function showErrorModal(message) {
    // For now, we'll use the success modal for errors too, but with different styling
    // You can create a separate error modal if needed
    showSuccessModal(message);
}

// Checkout functionality
let currentShippingCost = 0;
let currentTaxRate = 0.08; // 8% tax rate

function openCheckoutModal() {
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal && cart.length > 0) {
        populateCheckoutItems();
        updateCheckoutTotals();
        checkoutModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Re-render feather icons
        if (typeof feather !== 'undefined') {
            feather.replace();
        }
    }
}

function closeCheckoutModal() {
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) {
        checkoutModal.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
}

function populateCheckoutItems() {
    const checkoutItemsContainer = document.getElementById('checkout-items');
    if (!checkoutItemsContainer) return;
    
    checkoutItemsContainer.innerHTML = '';
    
    cart.forEach(item => {
        const itemElement = document.createElement('div');
        itemElement.className = 'flex justify-between items-center py-2';
        itemElement.innerHTML = `
            <div class="flex items-center space-x-3">
                <img src="${item.image}" alt="${item.name}" class="w-12 h-12 object-cover rounded">
                <div>
                    <h5 class="text-white font-medium">${item.name}</h5>
                    <p class="text-gray-400 text-sm">
                        ${item.size ? `Size: ${item.size}` : ''}
                        ${item.size && item.color ? ' • ' : ''}
                        ${item.color ? `Color: ${item.color}` : ''}
                        ${item.size || item.color ? ' • ' : ''}
                        Qty: ${item.quantity}
                    </p>
                </div>
            </div>
            <span class="text-white font-medium">$${item.total.toFixed(2)}</span>
        `;
        checkoutItemsContainer.appendChild(itemElement);
    });
}

function updateCheckoutTotals() {
    const subtotal = cart.reduce((sum, item) => sum + item.total, 0);
    const tax = subtotal * currentTaxRate;
    const total = subtotal + currentShippingCost + tax;
    
    const checkoutSubtotal = document.getElementById('checkout-subtotal');
    const checkoutShipping = document.getElementById('checkout-shipping');
    const checkoutTax = document.getElementById('checkout-tax');
    const checkoutTotal = document.getElementById('checkout-total');
    
    if (checkoutSubtotal) checkoutSubtotal.textContent = `$${subtotal.toFixed(2)}`;
    if (checkoutShipping) {
        checkoutShipping.textContent = currentShippingCost === 0 ? 'Free' : `$${currentShippingCost.toFixed(2)}`;
    }
    if (checkoutTax) checkoutTax.textContent = `$${tax.toFixed(2)}`;
    if (checkoutTotal) checkoutTotal.textContent = `$${total.toFixed(2)}`;
}

function handleShippingChange() {
    const shippingOptions = document.querySelectorAll('input[name="shipping"]');
    shippingOptions.forEach(option => {
        option.addEventListener('change', function() {
            switch(this.value) {
                case 'standard':
                    currentShippingCost = 0;
                    break;
                case 'express':
                    currentShippingCost = 9.99;
                    break;
                case 'overnight':
                    currentShippingCost = 19.99;
                    break;
            }
            updateCheckoutTotals();
        });
    });
}

function handlePaymentMethodChange() {
    const paymentMethods = document.querySelectorAll('input[name="payment-method"]');
    const cardDetails = document.getElementById('card-details');
    
    paymentMethods.forEach(method => {
        method.addEventListener('change', function() {
            if (this.value === 'card') {
                cardDetails.classList.remove('hidden');
            } else {
                cardDetails.classList.add('hidden');
            }
        });
    });
}

function validateCheckoutForm() {
    const requiredFields = [
        'first-name', 'last-name', 'email', 'phone', 
        'address', 'city', 'state', 'zip', 'country'
    ];
    
    let isValid = true;
    const errors = [];
    
    requiredFields.forEach(fieldId => {
        const field = document.getElementById(fieldId);
        if (field && !field.value.trim()) {
            isValid = false;
            errors.push(`${field.previousElementSibling.textContent} is required`);
            field.classList.add('border-red-500');
        } else if (field) {
            field.classList.remove('border-red-500');
        }
    });
    
    // Validate payment method specific fields
    const selectedPaymentMethod = document.querySelector('input[name="payment-method"]:checked');
    if (selectedPaymentMethod && selectedPaymentMethod.value === 'card') {
        const cardFields = ['card-number', 'expiry', 'cvv', 'cardholder-name'];
        cardFields.forEach(fieldId => {
            const field = document.getElementById(fieldId);
            if (field && !field.value.trim()) {
                isValid = false;
                errors.push(`${field.previousElementSibling.textContent} is required`);
                field.classList.add('border-red-500');
            } else if (field) {
                field.classList.remove('border-red-500');
            }
        });
    }
    
    if (!isValid) {
        showErrorModal(errors.join('\n'));
    }
    
    return isValid;
}

function processOrder() {
    if (!validateCheckoutForm()) {
        return;
    }
    
    // Show "Coming Soon" modal instead of processing order
    showComingSoonModal();
    
    // Close checkout modal
    closeCheckoutModal();
}

// Coming Soon Modal Functions
function showComingSoonModal() {
    const comingSoonModal = document.getElementById('coming-soon-modal');
    if (comingSoonModal) {
        comingSoonModal.classList.remove('hidden');
        comingSoonModal.classList.add('flex');
        document.body.style.overflow = 'hidden';
    }
}

function closeComingSoonModal() {
    const comingSoonModal = document.getElementById('coming-soon-modal');
    if (comingSoonModal) {
        comingSoonModal.classList.add('hidden');
        comingSoonModal.classList.remove('flex');
        document.body.style.overflow = 'auto';
    }
}

// Initialize checkout functionality
document.addEventListener('DOMContentLoaded', function() {
    // Checkout button event listener
    const checkoutBtn = document.getElementById('checkout-btn');
    if (checkoutBtn) {
        checkoutBtn.addEventListener('click', openCheckoutModal);
    }
    
    // Close checkout modal event listener
    const closeCheckoutModalBtn = document.getElementById('close-checkout-modal');
    if (closeCheckoutModalBtn) {
        closeCheckoutModalBtn.addEventListener('click', closeCheckoutModal);
    }
    
    // Place order button event listener
    const placeOrderBtn = document.getElementById('place-order-btn');
    if (placeOrderBtn) {
        placeOrderBtn.addEventListener('click', processOrder);
    }
    
    // Initialize shipping and payment method handlers
    handleShippingChange();
    handlePaymentMethodChange();
    
    // Close modal when clicking outside
    const checkoutModal = document.getElementById('checkout-modal');
    if (checkoutModal) {
        checkoutModal.addEventListener('click', function(e) {
            if (e.target === checkoutModal) {
                closeCheckoutModal();
            }
        });
    }
    
    // Coming Soon modal event listeners
    const comingSoonOkBtn = document.getElementById('coming-soon-ok-btn');
    if (comingSoonOkBtn) {
        comingSoonOkBtn.addEventListener('click', closeComingSoonModal);
    }
    
    // Close coming soon modal when clicking outside
    const comingSoonModal = document.getElementById('coming-soon-modal');
    if (comingSoonModal) {
        comingSoonModal.addEventListener('click', function(e) {
            if (e.target === comingSoonModal) {
                closeComingSoonModal();
            }
        });
    }
});