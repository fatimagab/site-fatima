const VALID_USER = "Fatima";
const VALID_PASSWORD = "fatima2002";
const WHATSAPP_NUMBER = "5519971598190";
const PIX_KEY = "(19) 97159-8190 - Banco do Bradesco";
const currency = new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" });

const loginScreen = document.querySelector("#loginScreen");
const siteShell = document.querySelector("#siteShell");
const loginForm = document.querySelector("#loginForm");
const loginError = document.querySelector("#loginError");
const loginHint = document.querySelector("#loginHint");
const cartDrawer = document.querySelector("#cartDrawer");
const cartOverlay = document.querySelector("#cartOverlay");
const cartItems = document.querySelector("#cartItems");
const cartTotal = document.querySelector("#cartTotal");
const floatingCartCount = document.querySelector("#floatingCartCount");
const pixKey = document.querySelector("#pixKey");
const toast = document.querySelector("#toast");
const mainNav = document.querySelector("#mainNav");
const menuToggle = document.querySelector("#menuToggle");

let cart = JSON.parse(localStorage.getItem("fatimaProductionsCart")) || [];

pixKey.textContent = PIX_KEY;

function unlockSite() {
  loginScreen.classList.add("hidden");
  siteShell.classList.remove("locked");
  siteShell.removeAttribute("aria-hidden");
  setTimeout(() => loginScreen.remove(), 500);
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = document.querySelector("#username").value.trim();
  const password = document.querySelector("#password").value;

  if (username === VALID_USER && password === VALID_PASSWORD) {
    sessionStorage.setItem("fatimaProductionsLoggedIn", "true");
    unlockSite();
    return;
  }

  loginError.textContent = "Usuário ou senha incorretos.";
});

document.querySelector("#registerLink").addEventListener("click", () => {
  loginHint.textContent = "O cadastro personalizado pode ser conectado posteriormente. Use o acesso fornecido pela artista.";
});

document.querySelector("#forgotLink").addEventListener("click", () => {
  loginHint.textContent = "Recuperação de senha disponível com a administradora do portfólio.";
});

if (sessionStorage.getItem("fatimaProductionsLoggedIn") === "true") {
  unlockSite();
} else {
  siteShell.classList.add("locked");
}

function saveCart() {
  localStorage.setItem("fatimaProductionsCart", JSON.stringify(cart));
}

function getCartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function updateCartBadges() {
  const total = getCartQuantity();
  floatingCartCount.textContent = total;
}

function renderCart() {
  cartItems.innerHTML = "";

  if (!cart.length) {
    cartItems.innerHTML = '<p class="cart-empty">Seu carrinho está vazio.</p>';
  }

  cart.forEach((item) => {
    const row = document.createElement("article");
    row.className = "cart-item";
    row.innerHTML = `
      <img src="${item.image}" alt="${item.name}">
      <div>
        <h3>${item.name}</h3>
        <p>${currency.format(item.price)}</p>
        <div class="qty-row">
          <label>
            Qtd.
            <input type="number" min="1" value="${item.quantity}" data-qty="${item.id}">
          </label>
          <button type="button" data-remove="${item.id}">Remover</button>
        </div>
      </div>
    `;
    cartItems.appendChild(row);
  });

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  cartTotal.textContent = currency.format(total);
  updateCartBadges();
  saveCart();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2200);
}

function addToCart(card) {
  const product = {
    id: card.dataset.id,
    name: card.dataset.name,
    price: Number(card.dataset.price),
    image: card.dataset.image,
  };
  const existing = cart.find((item) => item.id === product.id);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  renderCart();
  showToast(`${product.name} adicionada ao carrinho.`);
}

document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", () => addToCart(button.closest(".art-card")));
});

cartItems.addEventListener("input", (event) => {
  const id = event.target.dataset.qty;
  if (!id) return;
  const item = cart.find((entry) => entry.id === id);
  item.quantity = Math.max(1, Number(event.target.value) || 1);
  renderCart();
});

cartItems.addEventListener("click", (event) => {
  const id = event.target.dataset.remove;
  if (!id) return;
  cart = cart.filter((item) => item.id !== id);
  renderCart();
});

function openCart() {
  cartDrawer.classList.add("open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartOverlay.classList.add("open");
}

function closeCart() {
  cartDrawer.classList.remove("open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartOverlay.classList.remove("open");
}

document.querySelector("#floatingCartButton").addEventListener("click", openCart);
document.querySelector("#closeCart").addEventListener("click", closeCart);
cartOverlay.addEventListener("click", closeCart);

document.querySelector("#clearCart").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.querySelector("#copyPixButton").addEventListener("click", async () => {
  if (!PIX_KEY || PIX_KEY === "Configure sua chave PIX") {
    showToast("Configure sua chave PIX antes de copiar.");
    return;
  }

  try {
    await navigator.clipboard.writeText(PIX_KEY);
    showToast("Chave PIX copiada.");
  } catch (error) {
    showToast("Não foi possível copiar o PIX.");
  }
});

document.querySelector("#checkoutButton").addEventListener("click", () => {
  if (!cart.length) {
    showToast("Adicione uma arte antes de finalizar.");
    return;
  }

  const lines = cart.map((item) => `• ${item.name} - ${currency.format(item.price)} x ${item.quantity}`);
  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const message = `Olá, Fátima!\n\nTenho interesse nas seguintes artes:\n\n${lines.join("\n")}\n\nTotal: ${currency.format(total)}\n\nPagamento via PIX: ${PIX_KEY}\n\nMeu nome é:\n\nNúmero do WhatsApp:`;
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank");
});

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector(".contact-form").addEventListener("submit", (event) => {
  event.preventDefault();
  showToast("Mensagem pronta para conexão com envio.");
  event.target.reset();
});

renderCart();
