checkAuth();

const form = document.getElementById("productForm");
const tableBody = document.querySelector("#productTable tbody");

let products = [];

// Carrega produtos da API ou do localStorage
async function loadProducts() {
  const saved = localStorage.getItem("products");
  if (saved) {
    products = JSON.parse(saved);
  } else {
    const res = await fetch("https://fakestoreapi.com/products");
    products = await res.json();
    localStorage.setItem("products", JSON.stringify(products));
  }
  renderTable();
}

// Renderiza tabela
function renderTable() {
  tableBody.innerHTML = "";
  products.forEach((p) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${p.id}</td>
      <td>${p.title}</td>
      <td>R$ ${p.price}</td>
      <td><img src="${p.image}" alt="${p.title}" width="50"></td>
      <td>
      <div class="actions">
        <button class="edit" onclick="editProduct(${p.id})">Editar</button>
        <button class="delete" onclick="deleteProduct(${p.id})">Excluir</button>
      </div>
      </td>
    `;
    tableBody.appendChild(tr);
  });
  localStorage.setItem("products", JSON.stringify(products)); // sempre salva
}

// Criar produto
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const newProduct = {
    id: Date.now(),
    title: document.getElementById("title").value,
    price: parseFloat(document.getElementById("price").value),
    image: document.getElementById("image").value,
  };

  products.push(newProduct);
  renderTable();
  form.reset();
  alert("Produto adicionado com sucesso!");
});

// Editar produto
function editProduct(id) {
  const product = products.find((p) => p.id === id);
  const novoTitulo = prompt("Novo título:", product.title);
  const novoPreco = prompt("Novo preço:", product.price);
  if (!novoTitulo || !novoPreco) return;

  product.title = novoTitulo;
  product.price = parseFloat(novoPreco);
  renderTable();
  alert("Produto editado com sucesso!");
}

// Excluir produto
function deleteProduct(id) {
  if (!confirm("Deseja realmente excluir este produto?")) return;
  products = products.filter((p) => p.id !== id);
  renderTable();
  alert("Produto excluído com sucesso!");
}

loadProducts();
