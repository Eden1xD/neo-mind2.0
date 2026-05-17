// ===============================
// ADMIN PRO MAX
// ===============================

const API = "http://localhost:3000/produtos";

// ===============================
// STATE
// ===============================

let produtos = [];
let produtoEditando = null;

let filtroAtual = "todos";
let buscaAtual = "";

// ===============================
// ELEMENTOS
// ===============================

const lista = document.getElementById("lista");

const busca = document.getElementById("busca");

const nome = document.getElementById("nome");
const marca = document.getElementById("marca");
const preco = document.getElementById("preco");
const estoque = document.getElementById("estoque");
const imagem = document.getElementById("imagem");
const categoria = document.getElementById("categoria");
const desconto = document.getElementById("desconto");
const selo = document.getElementById("selo");
const descricao = document.getElementById("descricao");

const destaque = document.getElementById("destaque");
const ativo = document.getElementById("ativo");
const frete = document.getElementById("frete");

const previewCard =
document.getElementById("previewCard");

const totalProdutos =
document.getElementById("totalProdutos");

const totalDestaques =
document.getElementById("totalDestaques");

const estoqueBaixo =
document.getElementById("estoqueBaixo");

// ===============================
// TOAST
// ===============================

function toast(msg, tipo = "success") {

  const toast = document.createElement("div");

  toast.className = `toast ${tipo}`;

  toast.innerHTML = `
    <div class="toast-icon">
      ${
        tipo === "success"
        ? "✅"
        : tipo === "error"
        ? "❌"
        : "⚠️"
      }
    </div>

    <div class="toast-text">
      ${msg}
    </div>
  `;

  document.body.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("show");
  }, 100);

  setTimeout(() => {
    toast.classList.remove("show");

    setTimeout(() => {
      toast.remove();
    }, 400);

  }, 3000);

}

// ===============================
// LOADER
// ===============================

function loader(show = true) {

  let old =
  document.getElementById("globalLoader");

  if(show){

    if(old) return;

    const div =
    document.createElement("div");

    div.id = "globalLoader";

    div.innerHTML = `
      <div class="loader-box">
        <div class="loader-spin"></div>
        <p>Carregando...</p>
      </div>
    `;

    document.body.appendChild(div);

  } else {

    old?.remove();

  }

}

// ===============================
// FORMATAR PREÇO
// ===============================

function formatarPreco(v){

  return Number(v)
  .toLocaleString("pt-BR",{
    style:"currency",
    currency:"BRL"
  });

}

// ===============================
// SKU
// ===============================

function gerarSKU(){

  return `
    SKU-
    ${Math.floor(Math.random()*99999)}
  `.replace(/\s/g,"");

}

// ===============================
// DATA
// ===============================

function dataAtual(){

  return new Date()
  .toLocaleDateString("pt-BR");

}

// ===============================
// PREÇO FINAL
// ===============================

function calcularPrecoFinal(){

  const valor =
  Number(preco.value) || 0;

  const desc =
  Number(desconto.value) || 0;

  return valor - (valor * desc / 100);

}

// ===============================
// VALIDAR
// ===============================

function validar(){

  if(!nome.value){
    toast("Digite o nome","error");
    return false;
  }

  if(!preco.value){
    toast("Digite o preço","error");
    return false;
  }

  if(!imagem.value){
    toast("Adicione imagem","error");
    return false;
  }

  if(!categoria.value){
    toast("Escolha categoria","error");
    return false;
  }

  return true;

}

// ===============================
// LIMPAR
// ===============================

function limpar(){

  nome.value = "";
  marca.value = "";
  preco.value = "";
  estoque.value = "";
  imagem.value = "";
  categoria.value = "";
  desconto.value = "";
  selo.value = "";
  descricao.value = "";

  destaque.checked = false;
  ativo.checked = true;
  frete.checked = false;

  produtoEditando = null;

  atualizarPreview();

  toast("Campos limpos");

}

// ===============================
// PREVIEW
// ===============================

function atualizarPreview(){

  previewCard.innerHTML = `

    <div class="preview-product">

      <img
      src="${
        imagem.value ||
        'https://via.placeholder.com/300x300'
      }">

      ${
        selo.value
        ? `<span class="preview-badge">
            ${selo.value}
          </span>`
        : ""
      }

      <h3>
        ${
          nome.value ||
          "Nome do Produto"
        }
      </h3>

      <p class="preview-brand">
        ${
          marca.value ||
          "Marca"
        }
      </p>

      <div class="preview-price">

        ${
          desconto.value
          ? `
          <span class="old-price">
            ${formatarPreco(preco.value || 0)}
          </span>
          `
          : ""
        }

        <strong>
          ${formatarPreco(calcularPrecoFinal())}
        </strong>

      </div>

      <button>
        Comprar Agora
      </button>

    </div>

  `;

}

// ===============================
// EVENTOS PREVIEW
// ===============================

[
  nome,
  marca,
  preco,
  imagem,
  desconto,
  selo
]
.forEach(el => {

  el.addEventListener(
    "input",
    atualizarPreview
  );

});

// ===============================
// SALVAR
// ===============================

async function salvar(){

  if(!validar()) return;

  const produto = {

    id:
    produtoEditando ||
    Date.now(),

    nome:nome.value,

    marca:marca.value,

    preco:Number(preco.value),

    precoFinal:
    calcularPrecoFinal(),

    estoque:Number(estoque.value),

    imagem:imagem.value,

    categoria:categoria.value,

    desconto:Number(desconto.value),

    selo:selo.value,

    descricao:descricao.value,

    destaque:destaque.checked,

    ativo:ativo.checked,

    frete:frete.checked,

    sku:gerarSKU(),

    criadoEm:dataAtual()

  };

  try{

    loader(true);

    if(produtoEditando){

      await fetch(
        `${API}/${produtoEditando}`,
        {
          method:"PUT",
          headers:{
            "Content-Type":"application/json"
          },
          body:JSON.stringify(produto)
        }
      );

      toast("Produto atualizado");

    } else {

      await fetch(API,{
        method:"POST",
        headers:{
          "Content-Type":"application/json"
        },
        body:JSON.stringify(produto)
      });

      toast("Produto criado");

    }

    limpar();

    carregarProdutos();

  } catch(err){

    console.error(err);

    toast("Erro ao salvar","error");

  } finally {

    loader(false);

  }

}

// ===============================
// CARD
// ===============================

function criarCard(p){

  return `

    <div class="produto-card">

      <div class="produto-top">

        <img src="${p.imagem}">

        ${
          p.selo
          ? `
          <span class="produto-selo">
            ${p.selo}
          </span>
          `
          : ""
        }

      </div>

      <div class="produto-content">

        <h3>${p.nome}</h3>

        <p class="produto-brand">
          ${p.marca || "Sem marca"}
        </p>

        <div class="produto-preco">

          ${
            p.desconto
            ? `
            <span>
              ${formatarPreco(p.preco)}
            </span>
            `
            : ""
          }

          <strong>
            ${formatarPreco(
              p.precoFinal || p.preco
            )}
          </strong>

        </div>

        <div class="produto-extra">

          <small>
            Estoque:
            ${p.estoque}
          </small>

          <small>
            ${p.categoria}
          </small>

        </div>

        <div class="produto-status">

          ${
            p.destaque
            ? `
            <span class="status destaque">
              ⭐ Destaque
            </span>
            `
            : ""
          }

          ${
            p.ativo
            ? `
            <span class="status ativo">
              ✅ Ativo
            </span>
            `
            : `
            <span class="status off">
              ❌ Inativo
            </span>
            `
          }

        </div>

        <div class="produto-actions">

          <button
          class="edit-btn"
          onclick="editarProduto(${p.id})">

            <i class="fa-solid fa-pen"></i>

          </button>

          <button
          class="delete-btn"
          onclick="deletarProduto(${p.id})">

            <i class="fa-solid fa-trash"></i>

          </button>

        </div>

      </div>

    </div>

  `;

}

// ===============================
// RENDER
// ===============================

function render(){

  lista.innerHTML = "";

  let filtrados = produtos;

  // BUSCA
  filtrados =
  filtrados.filter(p =>

    p.nome
    .toLowerCase()
    .includes(
      buscaAtual.toLowerCase()
    )

  );

  // FILTROS
  if(filtroAtual === "destaque"){

    filtrados =
    filtrados.filter(p => p.destaque);

  }

  if(filtroAtual === "ativo"){

    filtrados =
    filtrados.filter(p => p.ativo);

  }

  if(filtroAtual === "promo"){

    filtrados =
    filtrados.filter(p => p.desconto > 0);

  }

  // ORDENAR
  filtrados.sort((a,b) =>
    b.id - a.id
  );

  if(!filtrados.length){

    lista.innerHTML = `
      <div class="empty-box">

        <i class="fa-solid fa-box-open"></i>

        <h2>
          Nenhum produto encontrado
        </h2>

      </div>
    `;

    return;

  }

  filtrados.forEach(p => {

    lista.innerHTML += criarCard(p);

  });

}

// ===============================
// DASHBOARD
// ===============================

function atualizarDashboard(){

  totalProdutos.innerText =
  produtos.length;

  totalDestaques.innerText =
  produtos.filter(p => p.destaque).length;

  estoqueBaixo.innerText =
  produtos.filter(p => p.estoque <= 5).length;

}

// ===============================
// CARREGAR
// ===============================

async function carregarProdutos(){

  try{

    loader(true);

    const req =
    await fetch(API);

    produtos =
    await req.json();

    render();

    atualizarDashboard();

  } catch(err){

    console.error(err);

    toast(
      "Erro ao carregar produtos",
      "error"
    );

  } finally {

    loader(false);

  }

}

// ===============================
// EDITAR
// ===============================

function editarProduto(id){

  const p =
  produtos.find(x => x.id == id);

  if(!p) return;

  produtoEditando = p.id;

  nome.value = p.nome;
  marca.value = p.marca;
  preco.value = p.preco;
  estoque.value = p.estoque;
  imagem.value = p.imagem;
  categoria.value = p.categoria;
  desconto.value = p.desconto;
  selo.value = p.selo;
  descricao.value = p.descricao;

  destaque.checked = p.destaque;
  ativo.checked = p.ativo;
  frete.checked = p.frete;

  atualizarPreview();

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

  toast("Modo edição");

}

// ===============================
// DELETE
// ===============================

async function deletarProduto(id){

  const confirmar =
  confirm(
    "Deseja remover esse produto?"
  );

  if(!confirmar) return;

  try{

    await fetch(`${API}/${id}`,{
      method:"DELETE"
    });

    toast("Produto removido");

    carregarProdutos();

  } catch(err){

    toast(
      "Erro ao deletar",
      "error"
    );

  }

}

// ===============================
// BUSCA
// ===============================

busca.addEventListener("input",e => {

  buscaAtual = e.target.value;

  render();

});

// ===============================
// FILTROS
// ===============================

document
.querySelectorAll(".filter")
.forEach(btn => {

  btn.addEventListener("click",() => {

    document
    .querySelectorAll(".filter")
    .forEach(b =>
      b.classList.remove("active")
    );

    btn.classList.add("active");

    const txt =
    btn.innerText.toLowerCase();

    if(txt.includes("todos"))
      filtroAtual = "todos";

    if(txt.includes("destaques"))
      filtroAtual = "destaque";

    if(txt.includes("promo"))
      filtroAtual = "promo";

    if(txt.includes("ativos"))
      filtroAtual = "ativo";

    render();

  });

});

// ===============================
// AUTO REFRESH
// ===============================

setInterval(() => {

  carregarProdutos();

}, 15000);

// ===============================
// ATALHOS
// ===============================

document.addEventListener("keydown",e => {

  // CTRL + S
  if(e.ctrlKey && e.key === "s"){

    e.preventDefault();

    salvar();

  }

  // ESC
  if(e.key === "Escape"){

    limpar();

  }

});

// ===============================
// INIT
// ===============================

carregarProdutos();

atualizarPreview();

toast("Painel iniciado 🚀");