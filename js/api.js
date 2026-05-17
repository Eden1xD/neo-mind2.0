const API = "http://localhost:3000";

export async function getProdutos() {
  const res = await fetch(API + "/produtos");
  return res.json();
}

export async function addProduto(data) {
  return fetch(API + "/produtos", {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify(data)
  });
}