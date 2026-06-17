const state = {
  products: [],
  cart: [],
};

const cartCountElements = document.querySelectorAll('.cart-count');
const page = document.body.dataset.page;
let toastTimeout;

async function loadProducts() {
  try {
    const response = await fetch('data/products.json');
    state.products = await response.json();
  } catch (error) {
    console.error('Unable to load products', error);
    state.products = [];
  }
}

function getCart() {
  const saved = localStorage.getItem('fruit-cart');
  return saved ? JSON.parse(saved) : [];
}

function saveCart() {
  localStorage.setItem('fruit-cart', JSON.stringify(state.cart));
  updateCartCount();
}

function updateCartCount() {
  const total = state.cart.reduce((sum, item) => sum + item.quantity, 0);
  cartCountElements.forEach(el => {
    el.textContent = total;
  });
}

function showToast(message, type = 'success') {
  const toast = document.getElementById('toast-banner');
  if (!toast) return;
  toast.textContent = message;
  toast.className = `toast-banner ${type}`;
  toast.classList.remove('hidden');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3200);
}

function findProduct(id) {
  const key = String(id);
  return state.products.find(product => String(product.id) === key);
}

function addItemToCart(productId, quantity) {
  const pid = String(productId);
  const existing = state.cart.find(item => String(item.productId) === pid);
  if (existing) {
    existing.quantity += quantity;
  } else {
    state.cart.push({ productId: pid, quantity });
  }
  saveCart();
}

function setCartQuantity(productId, quantity) {
  const pid = String(productId);
  const cartItem = state.cart.find(item => String(item.productId) === pid);
  if (!cartItem) return;
  cartItem.quantity = Math.max(1, quantity);
  state.cart = state.cart.filter(item => item.quantity > 0);
  saveCart();
}

function removeCartItem(productId) {
  const pid = String(productId);
  state.cart = state.cart.filter(item => String(item.productId) !== pid);
  saveCart();
}

function getCartItems() {
  return state.cart.map(item => {
    const product = findProduct(item.productId);
    if (!product) return null;
    return { ...item, product, lineTotal: product.pricePerUnit * item.quantity };
  }).filter(Boolean);
}

function renderProducts() {
  const list = document.getElementById('products-list');
  if (!list) return;
  list.innerHTML = state.products.map(product => {
    return `
      <article class="product-card">
        <div class="product-header">
          <div class="product-icon">${product.emoji}</div>
          <div>
            <h2 class="product-name">${product.name}</h2>
            <p class="product-meta">${formatPrice(product.pricePerUnit)} / ${product.unit}</p>
          </div>
        </div>
        <p>${product.description}</p>
        <div class="product-actions">
          <div class="quantity-control">
            <button type="button" class="qty-btn" data-action="decrease" data-id="${product.id}">-</button>
            <input type="number" min="1" value="1" data-quantity="${product.id}" aria-label="Quantity for ${product.name}" />
            <button type="button" class="qty-btn" data-action="increase" data-id="${product.id}">+</button>
          </div>
          <div class="action-group">
            <button type="button" class="primary-button" data-action="add" data-id="${product.id}">Add to cart</button>
            <a href="product-details.html?id=${product.id}" class="secondary-button">View details</a>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderProductDetails() {
  const params = new URLSearchParams(window.location.search);
  const productId = params.get('id');
  const product = findProduct(productId);
  const detailCard = document.getElementById('product-detail-card');
  const errorMessage = document.getElementById('detail-error');

  if (!detailCard || !errorMessage) return;

  if (!product) {
    detailCard.hidden = true;
    errorMessage.hidden = false;
    return;
  }

  document.getElementById('detail-name').textContent = product.name;
  document.getElementById('detail-description').textContent = product.description;
  document.getElementById('detail-price').textContent = formatPrice(product.pricePerUnit);
  document.getElementById('detail-unit').textContent = `Per ${product.unit}`;
  document.getElementById('detail-emoji').textContent = product.emoji;

  const quantityInput = document.getElementById('detail-quantity');
  const decrease = document.getElementById('detail-decrease');
  const increase = document.getElementById('detail-increase');
  const addButton = document.getElementById('detail-add');

  decrease.addEventListener('click', () => {
    quantityInput.value = Math.max(1, Number(quantityInput.value) - 1);
  });

  increase.addEventListener('click', () => {
    quantityInput.value = Number(quantityInput.value) + 1;
  });

  // assign rather than addEventListener to avoid duplicate handlers
  addButton.onclick = () => {
    addItemToCart(product.id, Number(quantityInput.value));
    showToast(`${product.name} added to cart.`);
function renderCart() {
  const cartList = document.getElementById('cart-list');
  const cartSummary = document.getElementById('cart-summary');
  if (!cartList || !cartSummary) return;

  const items = getCartItems();
  if (items.length === 0) {
    cartList.innerHTML = `<div class="message message-warning">Your cart is empty. Return to Products to add items.</div>`;
    cartSummary.innerHTML = '';
    return;
  }

  cartList.innerHTML = items.map(item => `
    <article class="cart-item">
      <div>
        <h3>${item.product.emoji} ${item.product.name}</h3>
        <p class="product-meta">${formatPrice(item.product.pricePerUnit)} / ${item.product.unit}</p>
      </div>
      <div class="cart-item-actions">
        <div class="quantity-control">
          <button type="button" class="qty-btn" data-action="decrease" data-id="${item.productId}">-</button>
          <input type="number" min="1" value="${item.quantity}" data-quantity="${item.productId}" aria-label="Quantity for ${item.product.name}" />
          <button type="button" class="qty-btn" data-action="increase" data-id="${item.productId}">+</button>
        </div>
        <button type="button" class="remove-button" data-action="remove" data-id="${item.productId}">Remove</button>
        <p class="line-total">${formatPrice(item.lineTotal)}</p>
      </div>
    </article>
  `).join('');

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  cartSummary.innerHTML = `
    <div><strong>Subtotal</strong></div>
    <div><strong>${formatPrice(total)}</strong></div>
    <a href="checkout.html" class="primary-button">Proceed to Checkout</a>
  `;
}

function renderCheckout() {
  const checkoutSummary = document.getElementById('checkout-summary');
  const confirmation = document.getElementById('checkout-message');
  const processButton = document.getElementById('process-order');
  if (!checkoutSummary || !processButton) return;

  const items = getCartItems();
  if (items.length === 0) {
    checkoutSummary.innerHTML = `<div class="message message-warning">Your cart is empty. Add products before checking out.</div>`;
    processButton.disabled = true;
    return;
  }

  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  checkoutSummary.innerHTML = items.map(item => `
    <article class="checkout-card">
      <h3>${item.product.emoji} ${item.product.name}</h3>
      <p class="product-meta">Quantity: ${item.quantity}</p>
      <p class="checkout-price">${formatPrice(item.lineTotal)}</p>
    </article>
  `).join('');

  checkoutSummary.innerHTML += `
    <div class="cart-summary">
      <div><strong>Total</strong></div>
      <div><strong>${formatPrice(total)}</strong></div>
    </div>
  `;

  confirmation.hidden = true;
  processButton.disabled = false;
  processButton.onclick = () => {
    confirmation.hidden = false;
    showToast('Order processed successfully! Thank you for your purchase.', 'success');
}

function formatPrice(value) {
  return `$${value.toFixed(2)}`;
}

function attachProductEvents() {
  const list = document.getElementById('products-list');
  if (!list) return;

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const input = document.querySelector(`input[data-quantity="${id}"]`);
    const quantity = input ? Number(input.value) : 1;

    if (action === 'decrease') {
      input.value = Math.max(1, quantity - 1);
      return;
    }

    if (action === 'increase') {
      input.value = quantity + 1;
      return;
    }

    if (action === 'add') {
      addItemToCart(id, quantity);
      showToast('Added to cart.');
}

function attachCartEvents() {
  const list = document.getElementById('cart-list');
  if (!list) return;

  list.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    const action = button.dataset.action;
    const id = button.dataset.id;
    const input = document.querySelector(`input[data-quantity="${id}"]`);
    const quantity = input ? Number(input.value) : 1;

    if (action === 'decrease') {
      setCartQuantity(id, Math.max(1, quantity - 1));
      renderCart();
      showToast('Cart updated.');
      return;
    }

    if (action === 'increase') {
      setCartQuantity(id, quantity + 1);
      renderCart();
      showToast('Cart updated.');
      return;
    }

    if (action === 'remove') {
      removeCartItem(id);
      renderCart();
      showToast('Item removed from cart.', 'warning');
    }
  });

  list.addEventListener('change', event => {
    const input = event.target.closest('[data-quantity]');
    if (!input) return;
    const id = input.dataset.quantity;
    setCartQuantity(id, Number(input.value));
    renderCart();
    showToast('Cart updated.');
  });
}

async function init() {
  state.cart = getCart();
  await loadProducts();
  updateCartCount();

  if (page === 'products') {
    renderProducts();
    attachProductEvents();
  }

  if (page === 'product-details') {
    renderProductDetails();
  }

  if (page === 'cart') {
    renderCart();
    attachCartEvents();
  }

  if (page === 'checkout') {
    renderCheckout();
  }
}

init();
