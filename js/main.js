// ================= CONFIG =================
const API = "http://localhost:3000/produtos";

// ================= STATE =================
let produtosGlobal = [];
let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

// ================= ELEMENTOS =================
const modal = document.getElementById("modal");
const searchInput = document.getElementById("searchInput");

// ================= UTIL =================
const formatarPreco = v =>
  Number(v || 0).toFixed(2).replace(".", ",");

// ================= LOADING =================
function loading(show = true) {
  let el = document.getElementById("loading");

  if (show) {
    if (!el) {
      el = document.createElement("div");
      el.id = "loading";
      el.innerText = "Carregando produtos...";
      el.style.cssText = `
        position:fixed;
        top:0;
        left:0;
        width:100%;
        padding:10px;
        background:black;
        text-align:center;
        z-index:9999;
      `;
      document.body.appendChild(el);
    }
  } else {
    el?.remove();
  }
}

// ================= CARRINHO =================
function salvarCarrinho() {
  localStorage.setItem("carrinho", JSON.stringify(carrinho));
}

function adicionarCarrinho(id) {
  const item = carrinho.find(p => p.id == id);

  if (item) item.qtd++;
  else carrinho.push({ id, qtd: 1 });

  salvarCarrinho();
  atualizarBadge();
}

// ================= BADGE =================
function atualizarBadge() {
  const total = carrinho.reduce((acc, i) => acc + i.qtd, 0);
  const cartIcon = document.querySelector(".fa-cart-shopping");

  if (!cartIcon) return;

  let badge = document.getElementById("cartCount");

  if (!badge) {
    badge = document.createElement("span");
    badge.id = "cartCount";
    badge.style.cssText = `
      position:absolute;
      top:-5px;
      right:-10px;
      background:red;
      font-size:12px;
      padding:2px 6px;
      border-radius:10px;
    `;
    cartIcon.parentElement.style.position = "relative";
    cartIcon.parentElement.appendChild(badge);
  }

  badge.innerText = total;
}

// ================= MODAL =================
function abrirModal(id) {
  if (!modal) return;

  const p = produtosGlobal.find(x => x.id == id);
  if (!p) return;

  modal.innerHTML = `
    <div class="modal-content">
      <span class="close">&times;</span>

      <img src="${p.imagem || 'https://via.placeholder.com/300'}">
      <h2>${p.nome}</h2>

      <p class="preco">
        ${p.desconto ? `<span class="old">R$ ${formatarPreco(p.preco)}</span>` : ""}
        R$ ${formatarPreco(p.precoFinal || p.preco)}
      </p>

      <button class="buy-modal" data-id="${p.id}">
        Comprar 🛒
      </button>
    </div>
  `;

  modal.style.display = "flex";
}

function fecharModal() {
  if (modal) modal.style.display = "none";
}

// ESC
document.addEventListener("keydown", e => {
  if (e.key === "Escape") fecharModal();
});

// CLICK FORA
modal?.addEventListener("click", e => {
  if (e.target === modal) fecharModal();
});

// ================= CARD =================
function criarCard(p) {
  return `
    <div class="card">

      ${p.selo ? `<span class="badge">${p.selo}</span>` : ""}

      <div class="img-box">
        <img src="${p.imagem || 'https://via.placeholder.com/300'}" alt="${p.nome}">

        <div class="overlay">
          <button class="view-btn" data-id="${p.id}">
            <i class="fa-solid fa-eye"></i>
          </button>
        </div>
      </div>

      <h3>${p.nome}</h3>

      <p class="preco">
        ${p.desconto ? `<span class="old">R$ ${formatarPreco(p.preco)}</span>` : ""}
        R$ ${formatarPreco(p.precoFinal || p.preco)}
      </p>

      <button class="buy-btn" data-id="${p.id}">
        Comprar
      </button>
    </div>
  `;
}

// ================= RENDER =================
function render() {
  const grids = document.querySelectorAll(".grid-produtos");
  if (!grids.length) return;

  grids.forEach(g => g.innerHTML = "");

  const termo = searchInput?.value?.toLowerCase() || "";

  produtosGlobal
    .filter(p => p.ativo !== false)
    .filter(p => p.nome.toLowerCase().includes(termo))
    .forEach(p => {

      const section = document.querySelector(`#${p.categoria} .grid-produtos`);
      if (!section) return;

      section.innerHTML += criarCard(p);
    });
}

// ================= EVENTOS =================
document.addEventListener("click", e => {

  if (e.target.closest(".view-btn")) {
    abrirModal(e.target.closest(".view-btn").dataset.id);
  }

  if (e.target.classList.contains("close")) {
    fecharModal();
  }

  if (e.target.closest(".buy-btn")) {
    adicionarCarrinho(e.target.closest(".buy-btn").dataset.id);
  }

  if (e.target.closest(".buy-modal")) {
    adicionarCarrinho(e.target.closest(".buy-modal").dataset.id);
    fecharModal();
  }

});

// ================= BUSCA =================
searchInput?.addEventListener("input", render);

// ================= LOAD =================
async function carregar() {
  try {
    loading(true);

    const res = await fetch(API);

    if (!res.ok) throw new Error("Erro na API");

    produtosGlobal = await res.json();

    render();
    atualizarBadge();

  } catch (err) {
    console.error("Erro:", err);

    document.querySelectorAll(".grid-produtos").forEach(g => {
      g.innerHTML = "<p style='color:red'>Erro ao carregar 😢</p>";
    });

  } finally {
    loading(false);
  }
}

// ================= INIT =================
document.addEventListener("DOMContentLoaded", carregar);