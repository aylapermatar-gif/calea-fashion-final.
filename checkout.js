
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkForm");

  if (!form) return;

  const box = document.getElementById("orderSummary");

  // FORMAT RUPIAH
  function formatRupiah(value) {
    return "Rp " + Number(value).toLocaleString("id-ID");
  }

  // MENAMPILKAN RINGKASAN PESANAN
  function renderSummary() {
    const items = Cart.get();

    if (!box) return;

    box.innerHTML = `
      <h2>Order summary</h2>

      ${
        items.length
          ? items.map(item => `
              <div class="sumi">
                <div class="ph">
                  <img src="assets/${item.img}" alt="${item.name}">
                </div>

                <div>
                  ${item.name}
                  <br>
                  <small>
                    ${item.size} · ${item.color} · ×${item.qty}
                  </small>
                </div>

                <strong>
                  ${formatRupiah(item.price * item.qty)}
                </strong>
              </div>
            `).join("") + summaryLines()
          : `
              <p>
                Bag kamu kosong.
                <a href="produk.html">Lihat produk</a>
              </p>
            `
      }
    `;
  }

  renderSummary();

  // VALIDASI FORM
  const rules = {
    name: [
      value => value.length >= 3,
      "Nama lengkap minimal 3 karakter"
    ],

    phone: [
      value => /^(?:\+62|62|0)8\d{8,11}$/.test(
        value.replace(/[\s-]/g, "")
      ),
      "Nomor telepon tidak valid (contoh 081234567890)"
    ],

    email: [
      value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
      "Format email tidak valid"
    ],

    address: [
      value => value.length >= 10,
      "Alamat lengkap minimal 10 karakter"
    ],

    city: [
      value => value.length >= 3,
      "Kota wajib diisi"
    ],

    zip: [
      value => /^\d{5}$/.test(value),
      "Kode pos harus 5 digit"
    ]
  };

  // PROSES CHECKOUT
  form.addEventListener("submit", e => {
    e.preventDefault();

    let valid = true;

    for (const key in rules) {
      const element = form.elements[key];

      if (!element) continue;

      const error = !rules[key][0](
        element.value.trim()
      );

      const parent = element.parentElement;
      parent.classList.toggle("invalid", error);

      const message = parent.querySelector("em");

      if (message) {
        message.textContent = error
          ? rules[key][1]
          : "";
      }

      if (error) valid = false;
    }

    // VALIDASI METODE PEMBAYARAN
    const payment = form.elements.pay.value;
    const paymentError = form.querySelector("fieldset em");

    if (paymentError) {
      paymentError.textContent = payment
        ? ""
        : "Pilih metode pembayaran";
    }

    if (!payment) valid = false;

    // CEK KERANJANG
    if (Cart.count() === 0) {
      toast("Bag kamu masih kosong");
      valid = false;
    }

    if (!valid) {
      const firstError = form.querySelector(
        ".invalid input, .invalid textarea"
      );

      if (firstError) firstError.focus();

      return;
    }

    // DATA PESANAN
    const orderId =
      "CAL-" + Date.now().toString().slice(-8);

    const total = Cart.total();

    const customerName =
      form.elements.name.value.trim();

    const customerEmail =
      form.elements.email.value.trim();

    // TAMPILKAN KONFIRMASI
    const checkWrap = document.getElementById("checkWrap");
    const done = document.getElementById("done");

    if (!checkWrap || !done) return;

    checkWrap.hidden = true;
    done.hidden = false;

    done.innerHTML = `
      <h2>
        Terima kasih, ${customerName.split(" ")[0]}!
      </h2>

      <p>
        Pesananmu
        <strong>${orderId}</strong>
        sudah kami terima.
      </p>

      <p>
        Total pembayaran:
        <strong>${formatRupiah(total)}</strong>
        melalui ${payment}.
      </p>

      <p>
        Konfirmasi pesanan ditujukan ke
        ${customerEmail}.
      </p>

      <a class="btn" href="index.html">
        Kembali ke beranda
      </a>
    `;

    // KOSONGKAN KERANJANG SETELAH BERHASIL
    Cart.clear();

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
});
