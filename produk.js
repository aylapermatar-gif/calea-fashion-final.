
const PRODUCTS = [
  {id:1,name:"Lace Detail Shirt",cat:"Tops",price:249000,sizes:["XS","S","M","L","XL"],colors:[["Cream","#F3E6D3"],["Ivory","#FFFBF2"]],img:"product-1.jpg",badge:"best",trend:true,desc:"Kemeja feminin dengan detail renda halus pada kerah dan lengan."},
  {id:2,name:"Ribbon Tie Blouse",cat:"Tops",price:229000,sizes:["XS","S","M","L","XL"],colors:[["Blush","#F4CFD3"],["Ivory","#FFFBF2"]],img:"product-2.jpg",badge:"new",trend:true,desc:"Blouse cantik dengan detail pita di leher bergaya Korean feminine."},
  {id:3,name:"Off Shoulder Knit Top",cat:"Tops",price:199000,sizes:["XS","S","M","L","XL"],colors:[["Dusty Pink","#D8A3AF"],["Cream","#F3E6D3"]],img:"product-3.jpg",badge:"",trend:false,desc:"Atasan rajut off shoulder dengan tekstur lembut."},
  {id:4,name:"Peplum Lace Blouse",cat:"Tops",price:269000,sizes:["XS","S","M","L","XL"],colors:[["Ivory","#FFFBF2"],["Mauve","#8E5C6D"]],img:"product-4.jpg",badge:"new",trend:true,desc:"Blouse peplum dengan detail lace yang feminin."},
  {id:5,name:"Floral Corset Top",cat:"Tops",price:259000,sizes:["XS","S","M","L","XL"],colors:[["Blush","#F4CFD3"],["White","#FFFFFF"]],img:"product-5.jpg",badge:"best",trend:false,desc:"Corset top bermotif floral dengan detail feminin."},
  {id:6,name:"Ruffle Sleeve Blouse",cat:"Tops",price:239000,sizes:["XS","S","M","L","XL"],colors:[["White","#FFFFFF"],["Cream","#F3E6D3"]],img:"product-6.jpg",badge:"",trend:false,desc:"Blouse berlengan ruffle untuk gaya feminine chic."},
  {id:7,name:"Layered Lace Skirt",cat:"Bottoms",price:279000,sizes:["XS","S","M","L","XL"],colors:[["Ivory","#FFFBF2"],["Blush","#F4CFD3"]],img:"product-7.jpg",badge:"new",trend:true,desc:"Rok berlapis renda dengan tampilan romantic."},
  {id:8,name:"Satin Midi Skirt",cat:"Bottoms",price:299000,sizes:["XS","S","M","L","XL"],colors:[["Dusty Pink","#D8A3AF"],["Cream","#F3E6D3"],["Mauve","#8E5C6D"]],img:"product-8.jpg",badge:"best",trend:true,desc:"Rok midi satin dengan kilau lembut dan elegan."},
  {id:9,name:"Capri Pants",cat:"Bottoms",price:219000,sizes:["XS","S","M","L","XL"],colors:[["Cream","#F3E6D3"],["Black","#2E2A2C"]],img:"product-9.jpg",badge:"",trend:false,desc:"Celana capri dengan potongan rapi untuk gaya elegant casual."},
  {id:10,name:"Elegant Wide Leg Pants",cat:"Bottoms",price:289000,sizes:["XS","S","M","L","XL"],colors:[["Ivory","#FFFBF2"],["Black","#2E2A2C"]],img:"product-10.jpg",badge:"",trend:false,desc:"Celana wide leg high waist dengan bahan yang jatuh."},
  {id:11,name:"Feminine Mini Dress",cat:"Dresses",price:349000,sizes:["XS","S","M","L","XL"],colors:[["Blush","#F4CFD3"],["White","#FFFFFF"]],img:"product-11.jpg",badge:"best",trend:true,desc:"Mini dress dengan siluet feminin untuk acara spesial."},
  {id:12,name:"Coquette Cardigan",cat:"Outerwear",price:279000,sizes:["S","M","L"],colors:[["Blush","#F4CFD3"],["Cream","#F3E6D3"]],img:"product-12.jpg",badge:"new",trend:true,desc:"Cardigan rajut dengan sentuhan coquette dan kancing mungil."}
];

const rp = n => "Rp " + Number(n).toLocaleString("id-ID");

const BADGE = {
  best: "Best Seller",
  new: "New Arrival"
};

function productCard(p) {
  const badges = p.badge
    ? `<span class="badge">${BADGE[p.badge]}</span>`
    : "";

  const sizes = p.sizes.map(s => `
    <button type="button" class="chip size" data-size="${s}">
      ${s}
    </button>
  `).join("");

  const colors = p.colors.map((c, i) => `
    <button type="button"
      class="dot color ${i === 0 ? "sel" : ""}"
      data-color="${c[0]}"
      style="background:${c[1]}"
      title="${c[0]}"
      aria-label="Warna ${c[0]}">
    </button>
  `).join("");

  return `
    <article class="card" data-id="${p.id}">
      <div class="ph">
        ${badges}
        <img src="assets/${p.img}"
             alt="${p.name}"
             loading="lazy">
      </div>

      <div class="info">
        <span class="cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <p class="price">${rp(p.price)}</p>
        <p class="desc">${p.desc}</p>

        <div class="opts" role="group" aria-label="Pilih ukuran">
          ${sizes}
        </div>

        <div class="dots" role="group" aria-label="Pilih warna">
          ${colors}
        </div>

        <button type="button" class="btn add">
          Add to Bag
        </button>
      </div>
    </article>
  `;
}

function renderShopProducts() {
  const grid = document.getElementById("shopGrid");
  if (!grid) return;

  const catBox = document.getElementById("cats");
  const search = document.getElementById("q");
  const sort = document.getElementById("sort");
  const empty = document.getElementById("empty");
  const count = document.getElementById("count");

  if (!catBox || !search || !sort || !empty || !count) {
    console.error("Elemen Shop belum lengkap.");
    return;
  }

  const state = {
    q: "",
    cat: "Semua",
    sort: ""
  };

  const categories = [
    "Semua",
    ...new Set(PRODUCTS.map(p => p.cat))
  ];

  catBox.innerHTML = categories.map(c => `
    <button type="button"
      class="chip ${c === "Semua" ? "sel" : ""}"
      data-cat="${c}">
      ${c}
    </button>
  `).join("");

  function render() {
    let list = PRODUCTS.filter(p => {
      const categoryMatch =
        state.cat === "Semua" || p.cat === state.cat;

      const searchMatch =
        (p.name + " " + p.cat + " " + p.desc)
          .toLowerCase()
          .includes(state.q);

      return categoryMatch && searchMatch;
    });

    if (state.sort === "asc") {
      list.sort((a, b) => a.price - b.price);
    }

    if (state.sort === "desc") {
      list.sort((a, b) => b.price - a.price);
    }

    grid.innerHTML = list.map(productCard).join("");
    empty.hidden = list.length !== 0;
    count.textContent = list.length + " produk";
  }

  search.addEventListener("input", e => {
    state.q = e.target.value.trim().toLowerCase();
    render();
  });

  sort.addEventListener("change", e => {
    state.sort = e.target.value;
    render();
  });

  catBox.addEventListener("click", e => {
    const button = e.target.closest("[data-cat]");
    if (!button) return;

    state.cat = button.dataset.cat;

    catBox.querySelectorAll(".chip").forEach(chip => {
      chip.classList.toggle("sel", chip === button);
    });

    render();
  });

  render();
}

document.addEventListener("DOMContentLoaded", renderShopProducts);
