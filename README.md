# CALÉA – Women's Fashion Boutique

Website e-commerce fashion (HTML, CSS, JavaScript murni): search, filter kategori, sorting harga, pilih ukuran/warna, Add to Bag, keranjang localStorage, validasi checkout.

## Struktur
```
calea-fashion/
├── index.html  produk.html  keranjang.html  checkout.html  about.html  contact.html
├── style.css
├── app.js  produk.js  cart.js  checkout.js
└── assets/   (isi dengan 21 foto, daftar di bawah)
```

## PENTING: foto belum ada di folder assets/
Saya tidak bisa mengunduh foto (akses internet sandbox saya tidak mencakup Unsplash/Pexels) dan tidak memberi URL karangan. Kode sudah memanggil file lokal di `assets/`. Selama file belum ada, kotak foto tampil sebagai blok gradasi pink tanpa ikon gambar rusak.

Cara melengkapi: buka link pencarian di bawah, pilih foto yang benar-benar sesuai produk (foto lace shirt harus atasan lace), unduh, ganti nama sesuai kolom pertama, simpan di `assets/`. Pakai .jpg lebar sekitar 1000–1600 px. Unsplash dan Pexels mengizinkan pemakaian gratis; cantumkan kredit fotografer di laporan.

| File | Untuk | Cari foto |
|---|---|---|
| `assets/hero.jpg` | Banner utama (portrait 4:5) | [Unsplash](https://unsplash.com/s/photos/woman-fashion-pink-feminine) · [Pexels](https://www.pexels.com/search/woman%20fashion%20pink%20feminine/) |
| `assets/highlight-1.jpg` | Highlight lace & ribbon (landscape) | [Unsplash](https://unsplash.com/s/photos/woman-lace-blouse) · [Pexels](https://www.pexels.com/search/woman%20lace%20blouse/) |
| `assets/highlight-2.jpg` | Highlight skirts & dresses (landscape) | [Unsplash](https://unsplash.com/s/photos/woman-skirt-dress-fashion) · [Pexels](https://www.pexels.com/search/woman%20skirt%20dress%20fashion/) |
| `assets/story.jpg` | Brand story (portrait) | [Unsplash](https://unsplash.com/s/photos/boutique-clothing-rack-pink) · [Pexels](https://www.pexels.com/search/boutique%20clothing%20rack%20pink/) |
| `assets/about-1.jpg` | About (portrait) | [Unsplash](https://unsplash.com/s/photos/woman-feminine-style-portrait) · [Pexels](https://www.pexels.com/search/woman%20feminine%20style%20portrait/) |
| `assets/about-2.jpg` | About (landscape) | [Unsplash](https://unsplash.com/s/photos/lace-fabric-detail) · [Pexels](https://www.pexels.com/search/lace%20fabric%20detail/) |
| `assets/about-3.jpg` | About (landscape) | [Unsplash](https://unsplash.com/s/photos/women-fashion-pastel) · [Pexels](https://www.pexels.com/search/women%20fashion%20pastel/) |
| `assets/lace-shirt.jpg` | Lace Detail Shirt | [Unsplash](https://unsplash.com/s/photos/woman-white-lace-shirt) · [Pexels](https://www.pexels.com/search/woman%20white%20lace%20shirt/) |
| `assets/ribbon-blouse.jpg` | Ribbon Tie Blouse | [Unsplash](https://unsplash.com/s/photos/woman-bow-blouse) · [Pexels](https://www.pexels.com/search/woman%20bow%20blouse/) |
| `assets/knit-offshoulder.jpg` | Off Shoulder Knit Top | [Unsplash](https://unsplash.com/s/photos/woman-off-shoulder-knit-top) · [Pexels](https://www.pexels.com/search/woman%20off%20shoulder%20knit%20top/) |
| `assets/peplum-blouse.jpg` | Peplum Lace Blouse | [Unsplash](https://unsplash.com/s/photos/woman-peplum-blouse) · [Pexels](https://www.pexels.com/search/woman%20peplum%20blouse/) |
| `assets/corset-top.jpg` | Floral Corset Top | [Unsplash](https://unsplash.com/s/photos/woman-floral-corset-top) · [Pexels](https://www.pexels.com/search/woman%20floral%20corset%20top/) |
| `assets/ruffle-blouse.jpg` | Ruffle Sleeve Blouse | [Unsplash](https://unsplash.com/s/photos/woman-ruffle-sleeve-blouse) · [Pexels](https://www.pexels.com/search/woman%20ruffle%20sleeve%20blouse/) |
| `assets/lace-skirt.jpg` | Layered Lace Skirt | [Unsplash](https://unsplash.com/s/photos/woman-lace-skirt) · [Pexels](https://www.pexels.com/search/woman%20lace%20skirt/) |
| `assets/satin-skirt.jpg` | Satin Midi Skirt | [Unsplash](https://unsplash.com/s/photos/woman-satin-midi-skirt) · [Pexels](https://www.pexels.com/search/woman%20satin%20midi%20skirt/) |
| `assets/capri-pants.jpg` | Capri Pants | [Unsplash](https://unsplash.com/s/photos/woman-capri-pants) · [Pexels](https://www.pexels.com/search/woman%20capri%20pants/) |
| `assets/wide-leg-pants.jpg` | Elegant Wide Leg Pants | [Unsplash](https://unsplash.com/s/photos/woman-wide-leg-pants) · [Pexels](https://www.pexels.com/search/woman%20wide%20leg%20pants/) |
| `assets/mini-dress.jpg` | Feminine Mini Dress | [Unsplash](https://unsplash.com/s/photos/woman-mini-dress) · [Pexels](https://www.pexels.com/search/woman%20mini%20dress/) |
| `assets/coquette-cardigan.jpg` | Coquette Cardigan | [Unsplash](https://unsplash.com/s/photos/woman-knit-cardigan-pink) · [Pexels](https://www.pexels.com/search/woman%20knit%20cardigan%20pink/) |
| `assets/pinafore-dress.jpg` | Bow Pinafore Dress | [Unsplash](https://unsplash.com/s/photos/woman-pinafore-dress) · [Pexels](https://www.pexels.com/search/woman%20pinafore%20dress/) |
| `assets/pearl-cardigan.jpg` | Pearl Button Cardigan | [Unsplash](https://unsplash.com/s/photos/woman-cardigan-buttons) · [Pexels](https://www.pexels.com/search/woman%20cardigan%20buttons/) |

## Menjalankan lokal
Klik dua kali `index.html`, atau jalankan `python -m http.server 8000` lalu buka http://localhost:8000.

## Upload ke GitHub
1. Buat repository baru di github.com, mis. `calea-fashion` (Public).
2. Web: **Add file → Upload files**, seret seluruh isi folder (termasuk `assets`), lalu **Commit changes**. Atau terminal:
```
cd calea-fashion
git init
git add .
git commit -m "CALEA fashion website"
git branch -M main
git remote add origin https://github.com/USERNAME/calea-fashion.git
git push -u origin main
```

## Aktifkan GitHub Pages
1. Repository → **Settings → Pages**.
2. Source: **Deploy from a branch**, Branch `main`, folder `/ (root)`, klik **Save**.
3. Tunggu 1–3 menit; situs ada di `https://USERNAME.github.io/calea-fashion/`.
4. Nama file di GitHub Pages case-sensitive: pakai huruf kecil persis seperti tabel.
