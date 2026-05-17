    const API = "http://localhost:3000/produtos";

async function carregarCategoria(cat){

  const grid = document.getElementById("gridProdutos");

  try{

    const res = await fetch(API);

    const produtos = await res.json();

    const filtrados = produtos.filter(p =>
      p.categoria === cat &&
      p.ativo !== false
    );

    grid.innerHTML = "";

    filtrados.forEach(p => {

      grid.innerHTML += `
      
      <div class="card">

        ${p.selo ? `
          <span class="badge">
            ${p.selo}
          </span>
        ` : ""}

        <div class="img-box">

          <img src="${p.imagem}">

          <div class="overlay">

            <button>
              <i class="fa-solid fa-eye"></i>
            </button>

            <button>
              <i class="fa-solid fa-cart-shopping"></i>
            </button>

          </div>

        </div>

        <div class="card-content">

          <p class="categoria">
            ${p.categoria}
          </p>

          <h3>
            ${p.nome}
          </h3>

          <div class="preco">

            ${
              p.desconto
              ?
              `<span class="old">
                R$ ${p.preco}
              </span>`
              :
              ""
            }

            R$ ${p.precoFinal || p.preco}

          </div>

          <button class="buy-btn">
            Comprar Agora
          </button>

        </div>

      </div>

      `;

    });

  }catch(err){

    grid.innerHTML = `
      <p>
        Erro ao carregar produtos 😢
      </p>
    `;

    console.log(err);

  }

}