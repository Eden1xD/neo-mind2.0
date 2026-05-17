const express = require("express");
const fs = require("fs");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(express.json());
app.use(cors());

const DB = path.join(__dirname, "db.json");

/* ================= FUNÇÕES ================= */

function readDB() {
  return JSON.parse(fs.readFileSync(DB));
}

function saveDB(data) {
  fs.writeFileSync(
    DB,
    JSON.stringify(data, null, 2)
  );
}

/* ========================================================= */
/* ======================== PRODUTOS ======================= */
/* ========================================================= */

/* LISTAR */
app.get("/produtos", (req, res) => {

  const db = readDB();

  res.json(db.produtos);

});

/* CRIAR */
app.post("/produtos", (req, res) => {

  const db = readDB();

  const produto = {

    id: Date.now(),

    nome: req.body.nome,

    preco: req.body.preco,

    precoFinal: req.body.precoFinal,

    estoque: req.body.estoque,

    imagem: req.body.imagem,

    categoria: req.body.categoria,

    desconto: req.body.desconto,

    selo: req.body.selo,

    destaque: req.body.destaque,

    ativo: req.body.ativo

  };

  db.produtos.push(produto);

  saveDB(db);

  res.json(produto);

});

/* EDITAR */
app.put("/produtos/:id", (req, res) => {

  const db = readDB();

  const index = db.produtos.findIndex(
    p => p.id == req.params.id
  );

  if(index === -1){

    return res
    .status(404)
    .json({ erro:"Produto não encontrado" });

  }

  db.produtos[index] = {

    ...db.produtos[index],

    ...req.body

  };

  saveDB(db);

  res.json(db.produtos[index]);

});

/* DELETE */
app.delete("/produtos/:id", (req, res) => {

  const db = readDB();

  db.produtos =
  db.produtos.filter(
    p => p.id != req.params.id
  );

  saveDB(db);

  res.json({
    ok:true
  });

});

/* ========================================================= */
/* ========================= LOGIN ========================= */
/* ========================================================= */

/* LOGIN */
app.post("/login", (req, res) => {

  const db = readDB();

  const {
    email,
    senha
  } = req.body;

  /* VERIFICA */
  const usuario =
  db.usuarios.find(
    u =>
      u.email === email &&
      u.senha === senha
  );

  /* ERRO */
  if(!usuario){

    return res.status(401).json({

      erro:"Email ou senha inválidos"

    });

  }

  /* SUCESSO */
  res.json({

    ok:true,

    usuario:{

      id:usuario.id,

      nome:usuario.nome,

      email:usuario.email

    }

  });

});

/* ========================================================= */
/* ======================= CADASTRO ======================== */
/* ========================================================= */

app.post("/cadastro", (req, res) => {

  const db = readDB();

  const {
    nome,
    email,
    senha
  } = req.body;

  /* EXISTE */
  const existe =
  db.usuarios.find(
    u => u.email === email
  );

  if(existe){

    return res.status(400).json({

      erro:"Email já cadastrado"

    });

  }

  const usuario = {

    id:Date.now(),

    nome,

    email,

    senha

  };

  db.usuarios.push(usuario);

  saveDB(db);

  res.json({

    ok:true,

    usuario

  });

});

/* ========================================================= */
/* ========================= SERVER ======================== */
/* ========================================================= */

app.listen(3000, () => {

  console.log(
    "🔥 SERVER ONLINE: http://localhost:3000"
  );

});