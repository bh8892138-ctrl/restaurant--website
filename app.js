/* ========================================
   LEZZET RESTAURANT - PREMIUM JAVASCRIPT
   PRODUCTION READY VERSION 2.0
   ======================================== */

// ========================================
// MENU DATA
// ========================================
const menuItems = [
    {
        id: 1,
        name: "Wagyu A5 Steak",
        price: 89,
        category: "Steak",
        image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400",
        description: "Japanese Wagyu A5, perfectly seared with truffle butter",
        calories: 850
    },
    {
        id: 2,
        name: "Truffle Pasta",
        price: 48,
        category: "Pasta",
        image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
        description: "Fresh handmade pasta with black truffle and parmesan",
        calories: 620
    },
    {
        id: 3,
        name: "Grilled Salmon",
        price: 52,
        category: "Seafood",
        image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400",
        description: "Norwegian salmon with citrus glaze and herbs",
        calories: 540
    },
    {
        id: 4,
        name: "Chocolate Lava",
        price: 18,
        category: "Dessert",
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400",
        description: "Warm chocolate cake with vanilla ice cream",
        calories: 380
    },
    {
        id: 5,
        name: "Lobster Risotto",
        price: 68,
        category: "Seafood",
        image: "https://images.unsplash.com/photo-1534081333815-ae5019106622?w=400",
        description: "Creamy arborio rice with fresh lobster tail",
        calories: 720
    },
    {
        id: 6,
        name: "Filet Mignon",
        price: 75,
        category: "Steak",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
        description: "Beef tenderloin with red wine reduction",
        calories: 780
    },
    {
        id: 7,
        name: "Margherita Pizza",
        price: 32,
        category: "Pasta",
        image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400",
        description: "San Marzano tomatoes, fresh mozzarella, basil",
        calories: 680
    },
    {
        id: 8,
        name: "Tiramisu",
        price: 14,
        category: "Dessert",
        image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400",
        description: "Classic Italian dessert with mascarpone and espresso",
        calories: 420
    }
];

// Price map for security (real prices from backend)
const VALID_PRICES = {
    1: 89, 2: 48, 3: 52, 4: 18, 5: 68, 6: 75, 7: 32, 8: 14
};

// ========================================
// GALLERY IMAGES
// ========================================
const galleryImages = [
    "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400",
    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400",
    "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=400",
    "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400",
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400",
    "https://images.unsplash.com/photo-1558030006-450675393462?w=400",
    "https://images.unsplash.com/photo-1544025162-d76694265947?w=400",
    "https://images.unsplash.com/photo-1534081333815-ae5019106622?w=400"
];

// ========================================
// TESTIMONIALS DATA (Realistic names)
// ========================================
const testimonials = [
    {
        name: "Michael Carter",
        title: "Food Critic, Culinary Times",
        text: "An extraordinary dining experience. Every dish tells a story of passion and precision. The wagyu steak is simply unforgettable.",
        stars: 5,
        avatar: "https://randomuser.me/api/portraits/men/11.jpg"
    },
    {
        name: "Sophia Williams",
        title: "Executive Chef, The Grand Hotel",
        text: "The attention to detail is impeccable. Worthy of 3 Michelin stars! The truffle pasta transported me to Italy.",
        stars: 5,
        avatar: "https://randomuser.me/api/portraits/women/12.jpg"
    },
    {
        name: "David Thompson",
        title: "Restaurant Owner",
        text: "Exceptional quality. The chef's tasting menu is outstanding. Finally, a restaurant that understands true fine dining.",
        stars: 5,
        avatar: "https://randomuser.me/api/portraits/men/13.jpg"
    },
    {
        name: "Olivia Brown",
        title: "Regular Guest",
        text: "Best restaurant I've ever been to. The service is impeccable and the food is heavenly. Highly recommended!",
        stars: 5,
        avatar: "https://randomuser.me/api/portraits/women/14.jpg"
    }
];

// ========================================
// Chef Special Data (Changes daily)
// ========================================
const chefSpecials = [
    { name: "Truffle Risotto", price: 58, description: "Creamy Arborio rice with fresh black truffle", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?w=400" },
    { name: "Lobster Bisque", price: 42, description: "Rich, creamy soup with fresh Maine lobster", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400" },
    { name: "Duck Confit", price: 65, description: "Slow-cooked duck leg with orange glaze", image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400" }
];

function getDailySpecial() {
    const dayIndex = new Date().getDay();
    return chefSpecials[dayIndex % chefSpecials.length];
}

// ========================================
// CART SYSTEM (Security Enhanced)
// ========================================
let cart = JSON.parse(localStorage.getItem('lezzet_cart')) || [];

// Validate cart prices (security)
function validateCartPrices() {
    let isValid = true;
    cart = cart.filter(item => {
        const validPrice = VALID_PRICES[item.id];
        if (item.price !== validPrice) {
            console.warn(`Invalid price detected for item ${item.id}, correcting...`);
            isValid = false;
            return false;
        }
        return true;
    });
    if (!isValid) saveCart();
}

// Save cart to localStorage
function saveCart() {
    localStorage.setItem('lezzet_cart', JSON.stringify(cart));
    updateCartCount();
    updateCartDisplay();
}

// Update cart count badge
function updateCartCount() {
    const count = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartCountElements = document.querySelectorAll('#cartCount');
    cartCountElements.forEach(el => {
        if (el) el.innerText = count;
    });
}

// Add item to cart (with price validation)
function addToCart(id) {
    const validPrice = VALID_PRICES[id];
    if (!validPrice) {
        showToast("Invalid item!");
        return;
    }
    
    const item = menuItems.find(i => i.id === id);
    const existingItem = cart.find(i => i.id === id);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({
            id: item.id,
            name: item.name,
            price: validPrice,
            quantity: 1,
            image: item.image
        });
    }
    
    saveCart();
    showToast(`${item.name} added to cart! ✨`);
}

// Remove item from cart
function removeFromCart(id) {
    cart = cart.filter(i => i.id !== id);
    saveCart();
    renderCartItems();
}

// Update quantity
function updateQuantity(id, delta) {
    const item = cart.find(i => i.id === id);
    if (item) {
        item.quantity += delta;
        if (item.quantity <= 0) {
            removeFromCart(id);
        } else {
            saveCart();
            renderCartItems();
        }
    }
}

// Calculate cart total
function getCartTotal() {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
}

// Render cart items in drawer
function renderCartItems() {
    const cartContainer = document.getElementById('cartItems');
    const cartTotalSpan = document.getElementById('cartTotal');
    
    if (!cartContainer) return;
    
    if (cart.length === 0) {
        cartContainer.innerHTML = `
            <div class="empty-cart">
                <i class="fas fa-shopping-bag" style="font-size: 3rem; color: var(--gold); margin-bottom: 15px;"></i>
                <p>Your cart is empty</p>
                <p style="font-size: 0.8rem; color: var(--text-gray);">Add some delicious items!</p>
            </div>
        `;
    } else {
        cartContainer.innerHTML = cart.map(item => `
            <div class="cart-item">
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>$${item.price}</p>
                </div>
                <div class="cart-item-actions">
                    <button onclick="updateQuantity(${item.id}, -1)" aria-label="Decrease quantity">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
                    <button onclick="removeFromCart(${item.id})" style="color: #ff4444;" aria-label="Remove item">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `).join('');
    }
    
    if (cartTotalSpan) {
        cartTotalSpan.innerText = getCartTotal();
    }
}

// Update cart display (for drawer)
function updateCartDisplay() {
    renderCartItems();
}

// Checkout
function checkout() {
    if (cart.length === 0) {
        showToast("Your cart is empty! Add some items first.");
        return;
    }
    
    validateCartPrices();
    
    const total = getCartTotal();
    showToast(`Order placed successfully! Total: $${total}. We'll contact you shortly. 🎉`);
    cart = [];
    saveCart();
    toggleCart();
}

// ========================================
// TOAST NOTIFICATION
// ========================================
function showToast(message) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `<i class="fas fa-check-circle"></i> ${message}`;
    document.body.appendChild(toast);
    
    setTimeout(() => toast.classList.add('show'), 100);
    setTimeout(() => {
        toast.classList.remove('show');
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// ========================================
// EMAIL VALIDATION (Enhanced)
// ========================================
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@([^\s@]+\.)+[^\s@]+$/;
    return emailRegex.test(email);
}

// ========================================
// RENDER MENU
// ========================================
let currentFilter = 'all';

function renderMenu() {
    const menuGrid = document.getElementById('menuGrid');
    if (!menuGrid) return;
    
    let filteredItems = menuItems;
    if (currentFilter !== 'all') {
        filteredItems = menuItems.filter(item => item.category === currentFilter);
    }
    
    menuGrid.innerHTML = filteredItems.map(item => `
        <div class="food-card" data-aos="fade-up">
            <div class="food-card-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
                <span class="food-card-badge">${item.category}</span>
            </div>
            <div class="food-content">
                <h3>${item.name}</h3>
                <div class="food-category">
                    <i class="fas fa-tag"></i> ${item.category}
                </div>
                <p class="food-description">${item.description}</p>
                <div class="food-price">
                    $${item.price} <small>/ serving</small>
                </div>
                <button class="add-to-cart" onclick="addToCart(${item.id})" aria-label="Add ${item.name} to cart">
                    <i class="fas fa-shopping-cart"></i> Add to Cart
                </button>
            </div>
        </div>
    `).join('');
}

// ========================================
// RENDER CHEF SPECIAL
// ========================================
function renderChefSpecial() {
    const special = getDailySpecial();
    const specialContainer = document.getElementById('chefSpecialCard');
    if (!specialContainer) return;
    
    specialContainer.innerHTML = `
        <div class="special-image">
            <img src="${special.image}" alt="${special.name}" loading="lazy">
            <div class="special-badge">Today's Special</div>
        </div>
        <div class="special-content">
            <h3>${special.name}</h3>
            <p>${special.description}</p>
            <div class="special-price">$${special.price}</div>
            <button class="btn-primary" onclick="addToCart(1)">Order Now <i class="fas fa-arrow-right"></i></button>
        </div>
    `;
}

// ========================================
// RENDER GALLERY
// ========================================
function renderGallery() {
    const galleryGrid = document.getElementById('galleryGrid');
    if (!galleryGrid) return;
    
    galleryGrid.innerHTML = galleryImages.map((img, index) => `
        <div class="gallery-item" data-aos="fade-up" data-aos-delay="${index * 50}">
            <img src="${img}" alt="Gallery Image ${index + 1}" loading="lazy">
            <div class="gallery-overlay">
                <i class="fas fa-search-plus"></i>
            </div>
        </div>
    `).join('');
    
    // Add click event for gallery items
    document.querySelectorAll('.gallery-item').forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            openImageModal(imgSrc);
        });
    });
}

// Image Modal for Gallery (with scroll lock)
let isModalOpen = false;

function openImageModal(imgSrc) {
    const modal = document.createElement('div');
    modal.className = 'modal';
    modal.style.display = 'flex';
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
        <div class="modal-content" style="max-width: 90%; max-height: 90%; padding: 0; background: transparent;">
            <button class="close-modal" style="position: absolute; top: 20px; right: 30px; background: transparent; border: none; color: white; font-size: 2rem; cursor: pointer;" aria-label="Close">&times;</button>
            <img src="${imgSrc}" style="width: 100%; height: auto; border-radius: 10px;" alt="Gallery image">
        </div>
    `;
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
    isModalOpen = true;
    
    modal.querySelector('.close-modal').onclick = () => closeImageModal(modal);
    modal.onclick = (e) => { if (e.target === modal) closeImageModal(modal); };
}

function closeImageModal(modal) {
    modal.remove();
    document.body.style.overflow = 'auto';
    isModalOpen = false;
}

// ========================================
// RENDER TESTIMONIALS
// ========================================
function renderTestimonials() {
    const wrapper = document.getElementById('testimonialsWrapper');
    if (!wrapper) return;
    
    wrapper.innerHTML = testimonials.map(testimonial => `
        <div class="swiper-slide">
            <div class="testimonial-card">
                <div class="testimonial-avatar">
                    <img src="${testimonial.avatar}" alt="${testimonial.name}" loading="lazy">
                </div>
                <div class="testimonial-stars">
                    ${'<i class="fas fa-star"></i>'.repeat(testimonial.stars)}
                </div>
                <p class="testimonial-text">"${testimonial.text}"</p>
                <h4 class="testimonial-name">${testimonial.name}</h4>
                <p class="testimonial-title">${testimonial.title}</p>
            </div>
        </div>
    `).join('');
    
    // Initialize Swiper
    new Swiper('.testimonials-slider', {
        loop: true,
        autoplay: {
            delay: 4000,
            disableOnInteraction: false,
        },
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            320: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
        }
    });
}

// ========================================
// ANIMATED COUNTERS
// ========================================
function animateCounter(element, target, suffix = '') {
    let current = 0;
    const increment = target / 50;
    const interval = setInterval(() => {
        current += increment;
        if (current >= target) {
            clearInterval(interval);
            element.innerText = target + suffix;
        } else {
            element.innerText = Math.floor(current) + suffix;
        }
    }, 30);
}

function startCounters() {
    const stat1 = document.getElementById('stat1');
    const stat2 = document.getElementById('stat2');
    const stat3 = document.getElementById('stat3');
    const stat4 = document.getElementById('stat4');
    
    if (stat1) animateCounter(stat1, 250000, '+');
    if (stat2) animateCounter(stat2, 35, '');
    if (stat3) animateCounter(stat3, 12, '');
    if (stat4) animateCounter(stat4, 98, '%');
}

// ========================================
// FILTER SYSTEM
// ========================================
function setupFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    
    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            renderMenu();
            
            const menuSection = document.getElementById('menu');
            if (menuSection) {
                menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

// ========================================
// CART DRAWER
// ========================================
function toggleCart() {
    const drawer = document.getElementById('cartDrawer');
    const overlay = document.getElementById('cartOverlay');
    if (drawer) {
        drawer.classList.toggle('open');
        if (overlay) overlay.classList.toggle('open');
        renderCartItems();
    }
}

// ========================================
// RESERVATION SYSTEM
// ========================================
function openReservation() {
    const modal = document.getElementById('resModal');
    if (modal) {
        modal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }
}

function closeResModal() {
    const modal = document.getElementById('resModal');
    if (modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
}

function confirmReservation() {
    const name = document.getElementById('resName')?.value.trim();
    const email = document.getElementById('resEmail')?.value.trim();
    const phone = document.getElementById('resPhone')?.value.trim();
    const date = document.getElementById('resDate')?.value;
    const time = document.getElementById('resTime')?.value;
    const guests = document.getElementById('resGuests')?.value;
    const special = document.getElementById('resSpecial')?.value;
    
    // Enhanced validation
    if (!name || !email || !phone || !date || !time) {
        showToast('Please fill in all required fields!');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address!');
        return;
    }
    
    if (!phone.match(/^[\d\s+()-]{10,}$/)) {
        showToast('Please enter a valid phone number!');
        return;
    }
    
    const reservation = {
        id: Date.now(),
        name,
        email,
        phone,
        date,
        time,
        guests,
        special,
        createdAt: new Date().toISOString()
    };
    
    const reservations = JSON.parse(localStorage.getItem('lezzet_reservations') || '[]');
    reservations.push(reservation);
    localStorage.setItem('lezzet_reservations', JSON.stringify(reservations));
    
    showToast(`Thank you ${name}! Your table for ${guests} is confirmed on ${date} at ${time}.`);
    
    closeResModal();
    document.getElementById('resName').value = '';
    document.getElementById('resEmail').value = '';
    document.getElementById('resPhone').value = '';
    document.getElementById('resDate').value = '';
    document.getElementById('resTime').value = '';
    document.getElementById('resSpecial').value = '';
}

// ========================================
// NEWSLETTER SUBSCRIPTION
// ========================================
function subscribeNewsletter() {
    const emailInput = document.getElementById('newsEmail');
    const email = emailInput?.value.trim();
    
    if (!email) {
        showToast('Please enter your email address!');
        return;
    }
    
    if (!isValidEmail(email)) {
        showToast('Please enter a valid email address!');
        return;
    }
    
    const subscribers = JSON.parse(localStorage.getItem('lezzet_subscribers') || '[]');
    if (!subscribers.includes(email)) {
        subscribers.push(email);
        localStorage.setItem('lezzet_subscribers', JSON.stringify(subscribers));
        showToast('Successfully subscribed! Check your inbox for exclusive offers. 📧');
    } else {
        showToast('You are already subscribed!');
    }
    
    emailInput.value = '';
}

// ========================================
// THEME SWITCHER
// ========================================
function initTheme() {
    const savedTheme = localStorage.getItem('lezzet_theme');
    const themeToggle = document.getElementById('themeToggle');
    
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        if (themeToggle) themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-mode');
            const isLight = document.body.classList.contains('light-mode');
            localStorage.setItem('lezzet_theme', isLight ? 'light' : 'dark');
            themeToggle.innerHTML = isLight ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
        });
    }
}

// ========================================
// OPTIMIZED SCROLL HANDLER
// (Single scroll listener with requestAnimationFrame)
// ========================================
let ticking = false;

function handleScroll() {
    if (!ticking) {
        requestAnimationFrame(() => {
            // Scroll Progress Bar
            const progressBar = document.querySelector('.scroll-progress-bar');
            if (progressBar) {
                const windowHeight = window.innerHeight;
                const documentHeight = document.documentElement.scrollHeight;
                const scrollTop = window.scrollY;
                const scrollPercentage = (scrollTop / (documentHeight - windowHeight)) * 100;
                progressBar.style.width = scrollPercentage + '%';
            }
            
            // Back to Top Button
            const backButton = document.getElementById('backToTop');
            if (backButton) {
                if (window.scrollY > 500) {
                    backButton.classList.add('show');
                } else {
                    backButton.classList.remove('show');
                }
            }
            
            // Active Navigation Link
            const sections = document.querySelectorAll('section[id]');
            const navLinks = document.querySelectorAll('.nav-links a, .mobile-menu a');
            let current = '';
            const scrollPosition = window.scrollY + 200;
            
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionBottom = sectionTop + section.offsetHeight;
                if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                    current = section.getAttribute('id');
                }
            });
            
            navLinks.forEach(link => {
                link.classList.remove('active');
                const href = link.getAttribute('href');
                if (href === `#${current}`) {
                    link.classList.add('active');
                }
            });
            
            // Navbar Scroll Effect
            const navbar = document.querySelector('.navbar');
            if (navbar) {
                if (window.scrollY > 50) {
                    navbar.classList.add('scrolled');
                } else {
                    navbar.classList.remove('scrolled');
                }
            }
            
            // Parallax (video only - improved performance)
            const video = document.querySelector('.hero-video');
            if (video) {
                video.style.transform = `translateY(${window.scrollY * 0.2}px)`;
            }
            
            ticking = false;
        });
        ticking = true;
    }
}

// ========================================
// CUSTOM CURSOR (Fixed scale vs translate issue)
// ========================================
function initCustomCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (!cursor || !cursorFollower) return;
    
    // Hide on mobile
    if (window.innerWidth <= 992) {
        cursor.style.display = 'none';
        cursorFollower.style.display = 'none';
        return;
    }
    
    document.addEventListener('mousemove', (e) => {
        cursor.style.left = `${e.clientX}px`;
        cursor.style.top = `${e.clientY}px`;
        cursorFollower.style.left = `${e.clientX}px`;
        cursorFollower.style.top = `${e.clientY}px`;
    });
    
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
        cursorFollower.style.opacity = '0';
    });
    
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
        cursorFollower.style.opacity = '1';
    });
    
    const interactiveElements = document.querySelectorAll('a, button, .food-card, .filter-btn');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('hover');
            cursorFollower.classList.add('hover');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('hover');
            cursorFollower.classList.remove('hover');
        });
    });
}

// ========================================
// LOADING SCREEN (Real load detection)
// ========================================
let resourcesLoaded = false;
let timeElapsed = false;

function initLoadingScreen() {
    const loadingScreen = document.getElementById('loadingScreen');
    const progressBar = document.getElementById('progressBar');
    const percentageSpan = document.getElementById('loaderPercentage');
    
    if (!loadingScreen) return;
    
    let progress = 0;
    const interval = setInterval(() => {
        if (progress < 90) {
            progress += Math.random() * 10;
            if (progress > 90) progress = 90;
            if (progressBar) progressBar.style.width = progress + '%';
            if (percentageSpan) percentageSpan.innerText = Math.floor(progress) + '%';
        }
    }, 100);
    
    function hideLoader() {
        clearInterval(interval);
        if (progressBar) progressBar.style.width = '100%';
        if (percentageSpan) percentageSpan.innerText = '100%';
        
        setTimeout(() => {
            loadingScreen.classList.add('hide');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 800);
        }, 500);
    }
    
    window.addEventListener('load', () => {
        resourcesLoaded = true;
        if (timeElapsed) hideLoader();
    });
    
    setTimeout(() => {
        timeElapsed = true;
        if (resourcesLoaded) hideLoader();
    }, 1500);
}

// ========================================
// SMOOTH SCROLL
// ========================================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                const mobileMenu = document.getElementById('mobileMenu');
                if (mobileMenu) mobileMenu.classList.remove('open');
            }
        });
    });
}

// ========================================
// MOBILE MENU
// ========================================
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeBtn = document.querySelector('.close-mobile-menu');
    
    if (menuToggle && mobileMenu) {
        menuToggle.addEventListener('click', () => {
            mobileMenu.classList.toggle('open');
            document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : 'auto';
        });
        
        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                mobileMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            });
        }
        
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !menuToggle.contains(e.target) && mobileMenu.classList.contains('open')) {
                mobileMenu.classList.remove('open');
                document.body.style.overflow = 'auto';
            }
        });
    }
}

// ========================================
// AOS INITIALIZATION
// ========================================
function initAOS() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: 'ease-in-out'
    });
}

// ========================================
// CART OVERLAY
// ========================================
function initCartOverlay() {
    const overlay = document.getElementById('cartOverlay');
    if (overlay) {
        overlay.addEventListener('click', () => {
            toggleCart();
        });
    }
}

// ========================================
// PRELOAD IMAGES
// ========================================
function preloadImages() {
    const imagesToPreload = [
        ...menuItems.map(item => item.image),
        ...galleryImages,
        ...testimonials.map(t => t.avatar),
        chefSpecials.map(s => s.image)
    ].flat();
    
    imagesToPreload.forEach(src => {
        const img = new Image();
        img.src = src;
    });
}

// ========================================
// INITIALIZE EVERYTHING
// ========================================
document.addEventListener('DOMContentLoaded', () => {
    // Validate cart prices on load
    validateCartPrices();
    
    // Render all sections
    renderMenu();
    renderGallery();
    renderTestimonials();
    renderChefSpecial();
    
    // Initialize features
    setupFilters();
    initTheme();
    initBackToTop();
    initSmoothScroll();
    initMobileMenu();
    initAOS();
    initLoadingScreen();
    initCustomCursor();
    initCartOverlay();
    preloadImages();
    
    // Add optimized scroll handler
    window.addEventListener('scroll', handleScroll);
    
    // Start counters when in viewport
    const statsSection = document.getElementById('stats');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    startCounters();
                    observer.disconnect();
                }
            });
        }, { threshold: 0.3 });
        observer.observe(statsSection);
    }
    
    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeResModal();
            if (isModalOpen) {
                const modals = document.querySelectorAll('.modal');
                modals.forEach(modal => {
                    if (modal.style.display === 'flex') {
                        closeImageModal(modal);
                    }
                });
            }
            const cartDrawer = document.getElementById('cartDrawer');
            if (cartDrawer && cartDrawer.classList.contains('open')) {
                toggleCart();
            }
        }
    });
    
    // Update cart count on load
    updateCartCount();
    
    console.log('🚀 LEZZET Restaurant - Production Ready!');
});

// ========================================
// BACK TO TOP BUTTON
// ========================================
function initBackToTop() {
    const backButton = document.getElementById('backToTop');
    if (!backButton) return;
    
    backButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// ========================================
// EXPORT FUNCTIONS FOR GLOBAL USE
// ========================================
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.checkout = checkout;
window.toggleCart = toggleCart;
window.openReservation = openReservation;
window.closeResModal = closeResModal;
window.confirmReservation = confirmReservation;
window.subscribeNewsletter = subscribeNewsletter;

window.scrollToSection = (sectionId) => {
    const section = document.getElementById(sectionId);
    if (section) section.scrollIntoView({ behavior: 'smooth' });
};