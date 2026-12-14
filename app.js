
function updateBadge() {
  const badge = document.getElementById("bagCount");

  if (badge && typeof Cart !== "undefined") {
    badge.textContent = Cart.count();
  }
}

function toast(message) {
  const element = document.getElementById("toast");

  if (!element) {
    alert(message);
    return;
  }

  element.textContent = message;
  element.classList.add("show");

  clearTimeout(toast.timer);

  toast.timer = setTimeout(() => {
    element.classList.remove("show");
  }, 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  const page = document.body.dataset.page;

  const header = document.getElementById("site-header");
  const footer = document.getElementById("site-footer");

  const nav = [
    ["home", "index.html", "Home"],
    ["shop", "produk.html", "Shop"],
    ["about", "about.html", "About"],
    ["contact", "contact.html", "Contact"]
  ];

  // HEADER
  if (header) {
    header.innerHTML = `
      <nav class="nav" aria-label="Menu utama">
        <a class="logo" href="index.html">CALÉA</a>

        <button
          class="burger"
          id="burger"
          aria-label="Buka menu"
          aria-expanded="false">
          ☰
        </button>

        <div class="links" id="links">
          ${nav.map(item => `
            <a href="${item[1]}"
              class="${item[0] === page ? "on" : ""}">
              ${item[2]}
            </a>
          `).join("")}

          <a class="bag ${page === "cart" ? "on" : ""}"
             href="keranjang.html">
            Bag <b id="bagCount">0</b>
          </a>
        </div>
      </nav>
    `;
  }

  // FOOTER
  if (footer) {
    footer.innerHTML = `
      <div class="foot">
        <div class="fg">

          <div>
            <a class="logo" href="index.html">CALÉA</a>
            <p style="margin-top:.6rem">
              Women's Fashion Boutique.
              Feminin, manis, dan percaya diri.
            </p>
          </div>

          <div>
            <h4>Belanja</h4>
            <a href="produk.html">Semua produk</a>
            <a href="keranjang.html">Shopping Bag</a>
            <a href="checkout.html">Checkout</a>
          </div>

          <div>
            <h4>CALÉA</h4>
            <a href="about.html">Tentang kami</a>
            <a href="contact.html">Contact</a>
          </div>

          <div>
            <h4>Kontak</h4>
            <p>
              hello@calea-fashion.id<br>
              +62 812-3456-7890<br>
              Bandung, Indonesia
            </p>
          </div>

        </div>

        <p class="copy">
          © 2026 CALÉA – Women's Fashion Boutique.
          Dibuat untuk tugas project.
        </p>
      </div>
    `;
  }

  updateBadge();

  // MOBILE MENU
  const burger = document.getElementById("burger");
  const links = document.getElementById("links");

  if (burger && links) {
    burger.addEventListener("click", () => {
      const opened = links.classList.toggle("open");

      burger.setAttribute("aria-expanded", opened);
    });
  }

  // HOMEPAGE PRODUCTS
  function fillProducts(id, products) {
    const element = document.getElementById(id);

    if (element) {
      element.innerHTML = products.map(productCard).join("");
    }
  }

  fillProducts(
    "trend",
    PRODUCTS.filter(p => p.trend).slice(0, 4)
  );

  fillProducts(
    "best",
    PRODUCTS.filter(p => p.badge === "best").slice(0, 4)
  );

  fillProducts(
    "newarr",
    PRODUCTS.filter(p => p.badge === "new").slice(0, 4)
  );

  // PRODUCT INTERACTIONS
  document.addEventListener("click", e => {
    const card = e.target.closest(".card");

    if (!card) return;

    const sizeButton = e.target.closest(".size");
    const colorButton = e.target.closest(".dot");
    const addButton = e.target.closest(".add");

    if (sizeButton) {
      card.querySelectorAll(".size").forEach(button => {
        button.classList.toggle("sel", button === sizeButton);
      });
    }

    if (colorButton) {
      card.querySelectorAll(".dot").forEach(button => {
        button.classList.toggle("sel", button === colorButton);
      });
    }

    if (addButton) {
      const size = card.querySelector(".size.sel");
      const color = card.querySelector(".dot.sel");

      if (!size) {
        toast("Silakan pilih ukuran terlebih dahulu.");
        return;
      }

      if (!color) {
        toast("Silakan pilih warna terlebih dahulu.");
        return;
      }

      const product = PRODUCTS.find(
        p => p.id === Number(card.dataset.id)
      );

      if (!product) return;

      Cart.add(
        product,
        size.dataset.size,
        color.dataset.color
      );

      toast(product.name + " berhasil ditambahkan ke Bag!");
    }
  });

  // NEWSLETTER
  const newsletter = document.getElementById("newsForm");

  if (newsletter) {
    newsletter.addEventListener("submit", e => {
      e.preventDefault();

      const email = document
        .getElementById("newsEmail")
        .value.trim();

      const message = document.getElementById("newsMsg");

      const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);

      message.textContent = valid
        ? "Terima kasih, kamu sudah terdaftar!"
        : "Masukkan alamat email yang valid.";

      if (valid) newsletter.reset();
    });
  }

  // CONTACT FORM
  const contact = document.getElementById("contactForm");

  if (contact) {
    contact.addEventListener("submit", e => {
      e.preventDefault();

      const form = contact.elements;

      const rules = {
        name: [
          value => value.length >= 3,
          "Nama minimal 3 karakter"
        ],
        email: [
          value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
          "Email tidak valid"
        ],
        subject: [
          value => value.length >= 3,
          "Subjek wajib diisi"
        ],
        msg: [
          value => value.length >= 10,
          "Pesan minimal 10 karakter"
        ]
      };

      let valid = true;

      for (const key in rules) {
        const field = form[key];

        if (!field) continue;

        const error = !rules[key][0](
          field.value.trim()
        );

        field.parentElement.classList.toggle(
          "invalid",
          error
        );

        const errorMessage =
          field.parentElement.querySelector("em");

        if (errorMessage) {
          errorMessage.textContent = error
            ? rules[key][1]
            : "";
        }

        if (error) valid = false;
      }

      const success = document.getElementById("contactOk");

      if (success) success.hidden = !valid;

      if (valid) contact.reset();
    });
  }
});
