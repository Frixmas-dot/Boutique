// Variables globales
let cartItems = [];
let currentUser = null;

// Elementos del DOM
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const cartIcon = document.getElementById('cartIcon');
const cartCount = document.getElementById('cartCount');
const cartSidebar = document.getElementById('cartSidebar');
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const continueShopping = document.getElementById('continueShopping');
const cartContent = document.getElementById('cartContent');
const totalPrice = document.getElementById('totalPrice');

// Cargar carrito del localStorage
function loadCart() {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
        cartItems = JSON.parse(savedCart);
        updateCartCount();
        renderCart();
    }
}

// Guardar carrito en localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cartItems));
}

// Event Listeners

// Menú hamburguesa - Abrir/Cerrar
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transition = 'all 0.3s ease';
    });
});

// Cerrar menú al hacer clic en un enlace
const navLinks = document.querySelectorAll('.nav-desktop a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Cerrar menú si se hace clic fuera de él
document.addEventListener('click', (e) => {
    if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
    }
});

// Abrir carrito
cartIcon.addEventListener('click', function(e) {
    e.preventDefault();
    openCart();
});

// Cerrar carrito
closeCart.addEventListener('click', closeCartSidebar);
cartOverlay.addEventListener('click', closeCartSidebar);
continueShopping.addEventListener('click', closeCartSidebar);

function openCart() {
    cartSidebar.classList.add('active');
    cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    renderCart();
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
    cartOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Función para agregar al carrito
function addToCart(productName, productPrice, productImage) {
    // Verificar si está logueado (opcional)
    if (!currentUser) {
        if (confirm('Debes iniciar sesión para agregar productos al carrito. ¿Deseas ir al login?')) {
            window.location.href = 'login/login.html';
        }
        return;
    }

    // Buscar si el producto ya existe
    const existingItem = cartItems.find(item => item.name === productName);
    
    if (existingItem) {
        existingItem.quantity++;
    } else {
        cartItems.push({
            id: Date.now(),
            name: productName,
            price: productPrice,
            image: productImage,
            quantity: 1
        });
    }
    
    updateCartCount();
    saveCart();
    animateCart();
    showNotification('Producto agregado al carrito');
}

// Actualizar contador del carrito
function updateCartCount() {
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
}

// Animar el icono del carrito
function animateCart() {
    cartIcon.style.transform = 'scale(1.2) rotate(5deg)';
    setTimeout(() => {
        cartIcon.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
}

// Renderizar carrito
function renderCart() {
    if (cartItems.length === 0) {
        cartContent.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Tu carrito está vacío</p>
                <small>¡Agrega productos para comenzar!</small>
            </div>
        `;
        totalPrice.textContent = '$0';
        return;
    }

    let cartHTML = '';
    let total = 0;

    cartItems.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;

        cartHTML += `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toLocaleString()}</div>
                    <div class="cart-item-actions">
                        <div class="quantity-controls">
                            <button class="quantity-btn minus" onclick="updateQuantity(${item.id}, -1)">
                                <i class="fas fa-minus"></i>
                            </button>
                            <span class="quantity-value">${item.quantity}</span>
                            <button class="quantity-btn plus" onclick="updateQuantity(${item.id}, 1)">
                                <i class="fas fa-plus"></i>
                            </button>
                        </div>
                        <button class="remove-item" onclick="removeItem(${item.id})">
                            <i class="fas fa-trash-alt"></i>
                        </button>
                    </div>
                </div>
            </div>
        `;
    });

    cartContent.innerHTML = cartHTML;
    totalPrice.textContent = `$${total.toLocaleString()}`;
}

// Actualizar cantidad
function updateQuantity(itemId, change) {
    const item = cartItems.find(i => i.id === itemId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeItem(itemId);
        } else {
            updateCartCount();
            saveCart();
            renderCart();
        }
    }
}

// Eliminar item
function removeItem(itemId) {
    cartItems = cartItems.filter(item => item.id !== itemId);
    updateCartCount();
    saveCart();
    renderCart();
    showNotification('Producto eliminado del carrito');
}

// Mostrar notificación
function showNotification(message) {
    console.log(message);
    
    // Crear notificación toast
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background-color: #333;
        color: white;
        padding: 15px 25px;
        border-radius: 4px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        z-index: 10000;
        animation: slideUp 0.3s ease;
    `;
    toast.textContent = message;
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId !== '#' && document.querySelector(targetId)) {
            document.querySelector(targetId).scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Efecto hover en botones
document.querySelectorAll('.btn-small').forEach(btn => {
    btn.addEventListener('mouseenter', function() {
        this.style.transition = 'background-color 0.3s ease';
    });
});

// Efecto en botones de wishlist
document.querySelectorAll('.btn-wishlist').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        this.style.color = this.style.color === 'rgb(201, 169, 110)' ? '#333' : '#c9a96e';
        this.style.transition = 'color 0.3s ease';
        
        this.style.transform = 'scale(1.2)';
        setTimeout(() => {
            this.style.transform = 'scale(1)';
        }, 200);
    });
});

// Verificar usuario logueado
function checkUserLogin() {
    const userFromLocal = localStorage.getItem('currentUser');
    const userFromSession = sessionStorage.getItem('currentUser');
    
    if (userFromLocal) {
        currentUser = JSON.parse(userFromLocal);
    } else if (userFromSession) {
        currentUser = JSON.parse(userFromSession);
    }
    
    if (currentUser) {
        updateUserInterface();
    }
}

// Actualizar interfaz para usuario logueado
function updateUserInterface() {
    const userIcon = document.querySelector('.header-icons a[href*="login"]');
    
    if (userIcon && currentUser) {
        userIcon.innerHTML = `
            <i class="fas fa-user"></i>
            <span class="user-name">${currentUser.name.split(' ')[0]}</span>
        `;
        userIcon.href = '#';
        userIcon.classList.add('user-logged');
        
        const userMenu = document.createElement('div');
        userMenu.className = 'user-menu';
        userMenu.innerHTML = `
            <a href="#"><i class="fas fa-user-circle"></i> Mi Perfil</a>
            <a href="#"><i class="fas fa-box"></i> Mis Pedidos</a>
            <a href="#"><i class="fas fa-heart"></i> Favoritos</a>
            <hr>
            <a href="#" id="logoutBtn"><i class="fas fa-sign-out-alt"></i> Cerrar Sesión</a>
        `;
        
        userIcon.parentElement.style.position = 'relative';
        userIcon.parentElement.appendChild(userMenu);
        
        userIcon.addEventListener('click', (e) => {
            e.preventDefault();
            userMenu.classList.toggle('show');
        });
        
        document.addEventListener('click', (e) => {
            if (!userIcon.contains(e.target) && !userMenu.contains(e.target)) {
                userMenu.classList.remove('show');
            }
        });
        
        document.getElementById('logoutBtn').addEventListener('click', (e) => {
            e.preventDefault();
            logout();
        });
    }
}

// Función de logout
function logout() {
    localStorage.removeItem('currentUser');
    sessionStorage.removeItem('currentUser');
    currentUser = null;
    window.location.reload();
}

// Inicializar
document.addEventListener('DOMContentLoaded', function() {
    console.log('Página Aluna cargada correctamente');
    checkUserLogin();
    loadCart();
});

// ===== CARRUSEL AUTOMÁTICO DE CATEGORÍAS SOLO EN MÓVIL =====
document.addEventListener('DOMContentLoaded', () => {
  const grid = document.querySelector('.categories-grid');
  const cards = document.querySelectorAll('.category-card');
  
  if (!grid || cards.length <= 1) return;

  let resizeTimeout;
  let carouselInterval;
  
  function initCarousel() {
    if (carouselInterval) {
      clearInterval(carouselInterval);
      carouselInterval = null;
    }
    
    if (window.innerWidth <= 768) {
      let index = 0;
      const total = cards.length;

      function showNextCard() {
        index = (index + 1) % total;
        grid.style.transform = `translateX(-${index * 100}vw)`;
        grid.style.transition = 'transform 0.8s ease-in-out';
      }

      carouselInterval = setInterval(showNextCard, 3000);
    } else {
      grid.style.transform = 'none';
      grid.style.transition = 'none';
    }
  }

  initCarousel();

  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      initCarousel();
    }, 250);
  });
});