// Scroll to products
function scrollToProducts() {
  document.querySelector("#products").scrollIntoView({ behavior: "smooth" });
}

// Quantity buttons
document.querySelectorAll(".product").forEach(product => {
  const minus = product.querySelector(".minus");
  const plus = product.querySelector(".plus");
  const input = product.querySelector(".qty-input");

  minus.addEventListener("click", () => {
    if (input.value > 1) input.value--;
  });
  plus.addEventListener("click", () => input.value++);
});

// Cart
let cart = [];
const cartBtn = document.getElementById("cart-btn");
const cartModal = document.getElementById("cart-modal");
const closeCart = document.getElementById("close-cart");
const cartItems = document.getElementById("cart-items");
const totalPrice = document.getElementById("total-price");
const cartCount = document.getElementById("cart-count");

// Add to cart
document.querySelectorAll(".add-cart").forEach(btn => {
  btn.addEventListener("click", () => {
    const name = btn.dataset.name;
    const price = parseFloat(btn.dataset.price);
    const qty = parseInt(btn.previousElementSibling.querySelector(".qty-input").value);

    const existing = cart.find(item => item.name === name);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ name, price, qty });
    }
    updateCart();
  });
});

// Cart modal behavior
cartBtn.onclick = () => { cartModal.style.display = "flex"; };
closeCart.onclick = () => { cartModal.style.display = "none"; };
window.onclick = e => { if (e.target === cartModal) cartModal.style.display = "none"; };

// Update cart display
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;
  let count = 0;

  cart.forEach(item => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `<p>${item.name} (${item.qty}) - $${(item.price * item.qty).toFixed(2)}</p>`;
    cartItems.appendChild(div);
    total += item.price * item.qty;
    count += item.qty;
  });

  totalPrice.textContent = total.toFixed(2);
  cartCount.textContent = count;
}
