
const Cart = {
  key: "calea_cart",

  get() {
    try {
      return JSON.parse(localStorage.getItem(this.key)) || [];
    } catch (e) {
      return [];
    }
  },

  save(cart) {
    localStorage.setItem(this.key, JSON.stringify(cart));

    if (typeof updateBadge === "function") {
      updateBadge();
    }
  },

  add(product, size, color) {
    const cart = this.get();
    const key = product.id + "|" + size + "|" + color;

    const existing = cart.find(item => item.key === key);

    if (existing) {
      existing.qty = Math.min(10, existing.qty + 1);
    } else {
      cart.push({
        key,
        id: product.id,
        name: product.name,
        price: product.price,
        img: product.img,
        size,
        color,
        qty: 1
      });
    }

    this.save(cart);
  },

  setQty(key, quantity) {
    const cart = this.get();
    const item = cart.find(i => i.key === key);

    if (!item) return;

    item.qty = Math.max(1, Math.min(10, quantity));
    this.save(cart);
  },

  remove(key) {
    this.save(this.get().filter(i => i.key !== key));
  },

  clear() {
    this.save([]);
  },

  count() {
    return this.get().reduce((sum, item) => sum + item.qty, 0);
  },

  subtotal() {
    return this.get().reduce(
      (sum, item) => sum + item.price * item.qty, 0
    );
  },

  shipping() {
    const subtotal = this.subtotal();

    if (subtotal === 0 || subtotal >= 500000) return 0;

    return 25000;
  },

  total() {
    return this.subtotal() + this.shipping();
  }
};

function summaryLines() {
  const shipping = Cart.shipping();

  return `
    <div class="ln">
      <span>Subtotal</span>
      <span>${rp(Cart.subtotal())}</span>
    </div>

    <div class="ln">
      <span>Shipping fee</span>
      <span>${shipping ? rp(shipping) : "Gratis"}</span>
    </div>

    <div class="ln tot">
      <span>Total pembayaran</span>
      <span>${rp(Cart.total())}</span>
    </div>

    ${Cart.subtotal() > 0 && shipping
      ? `<small>Gratis ongkir untuk belanja min. ${rp(500000)}</small>`
      : ""}
  `;
}

function renderCart() {
  const list = document.getElementById("cartList");
  const summary = document.getElementById("cartSummary");

  if (!list || !summary) return;

  const items = Cart.get();

  if (!items.length) {
    list.innerHTML = `
      <div class="box">
        <h2>Bag kamu masih kosong</h2>
        <p>Temukan blouse, rok, dan dress favoritmu di halaman shop.</p>
        <a class="btn" href="produk.html" style="width:auto">
          Mulai belanja
        </a>
      </div>
    `;

    summary.hidden = true;
    return;
  }

  summary.hidden = false;

  list.innerHTML = items.map(item => `
    <div class="ci" data-key="${item.key}">
      <div class="ph">
        <img src="assets/${item.img}" alt="${item.name}">
      </div>

      <div>
        <h3>${item.name}</h3>
        <small>Ukuran ${item.size} · ${item.color}</small>
        <br>
        <small>${rp(item.price)}</small>

        <div class="qty">
          <button type="button" data-act="dec">−</button>
          <span>${item.qty}</span>
          <button type="button" data-act="inc">+</button>
        </div>
      </div>

      <div>
        <strong>${rp(item.price * item.qty)}</strong>
        <button type="button" class="rm" data-act="rm">
          Remove
        </button>
      </div>
    </div>
  `).join("");

  summary.innerHTML = `
    <h2>Ringkasan</h2>
    ${summaryLines()}
    <a class="btn" href="checkout.html">
      Continue to Checkout
    </a>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  const list = document.getElementById("cartList");
  if (!list) return;

  list.addEventListener("click", e => {
    const button = e.target.closest("[data-act]");
    if (!button) return;

    const row = button.closest(".ci");
    const key = row.dataset.key;

    const item = Cart.get().find(i => i.key === key);

    if (button.dataset.act === "rm") {
      Cart.remove(key);
    } else if (item && button.dataset.act === "inc") {
      Cart.setQty(key, item.qty + 1);
    } else if (item && button.dataset.act === "dec") {
      Cart.setQty(key, item.qty - 1);
    }

    renderCart();
  });

  renderCart();
});
