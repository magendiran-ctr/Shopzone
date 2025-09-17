// Navbar background change on scroll
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 50) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }
});

// Fade-in animation on scroll
const fadeEls = document.querySelectorAll('.fade-in');

window.addEventListener('scroll', () => {
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 50) {
      el.classList.add('visible');
    }
  });
});

// Cart counter functionality
const cartCountEl = document.querySelector('.cart-count');
const addToCartBtns = document.querySelectorAll('.add-to-cart');
let cartCount = 0;

addToCartBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    cartCount++;
    cartCountEl.textContent = cartCount;
  });
});

// ========== MODAL FUNCTIONALITY ==========
const shopBtn = document.getElementById('shopBtn');
const modal = document.getElementById('shopModal');
const closeBtn = document.querySelector('.close');

shopBtn.addEventListener('click', (e) => {
  e.preventDefault();
  modal.style.display = 'flex'; // show modal
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none'; // close modal
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

const cartSidebar = document.getElementById('cart-sidebar');
const cartToggle = document.getElementById('cart-toggle');
const closeCart = document.getElementById('close-cart');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
let total = 0;

// Toggle sidebar
cartToggle.addEventListener('click', () => {
  cartSidebar.style.right = '0';
});

closeCart.addEventListener('click', () => {
  cartSidebar.style.right = '-400px';
});

// Add to Cart functionality
const buttons = document.querySelectorAll('.add-to-cart');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const name = button.dataset.name;
    const price = parseFloat(button.dataset.price);

    // Add item to list
    const li = document.createElement('li');
    li.textContent = `${name} - $${price.toFixed(2)}`;
    cartItems.appendChild(li);

    // Update total
    total += price;
    cartTotal.textContent = total.toFixed(2);

    // Open sidebar automatically
    cartSidebar.style.right = '0';
  });
});

// More products for Shop page
const shopProducts = [
  { name: "Smart Watch", price: 49.99, image: "https://picsum.photos/300/300?10" },
  { name: "Wireless Earbuds", price: 29.99, image: "https://picsum.photos/300/300?11" },
  { name: "Bluetooth Speaker", price: 39.99, image: "https://picsum.photos/300/300?12" },
  { name: "Fitness Band", price: 24.99, image: "https://picsum.photos/300/300?13" },
  { name: "DSLR Camera", price: 199.99, image: "https://picsum.photos/300/300?14" },
  { name: "Gaming Headset", price: 59.99, image: "https://picsum.photos/300/300?15" },
  { name: "VR Headset", price: 89.99, image: "https://picsum.photos/300/300?16" },
  { name: "Smartphone", price: 499.99, image: "https://picsum.photos/300/300?17" }
];

// Display products on Shop page
const shopGrid = document.getElementById("shopGrid");

if (shopGrid) {
  shopProducts.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");
    card.innerHTML = `
      <img src="${product.image}" alt="${product.name}">
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button>Add to Cart</button>
    `;
    shopGrid.appendChild(card);
  });
}
// Navbar scroll effect
window.addEventListener("scroll", function() {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});



