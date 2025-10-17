checkAuth(); // Garante que o usuário está logado

const productsContainer = document.getElementById("products");

async function loadProducts() {
  try {
    const res = await fetch("https://fakestoreapi.com/products");
    const products = await res.json();

    productsContainer.innerHTML = ""; // Limpa antes de exibir
    products.forEach((p) => {
      const card = document.createElement("div");
      card.classList.add("card");
      card.innerHTML = `
        <img src="${p.image}" alt="${p.title}">
        <h3>${p.title}</h3>
        <p>R$ ${p.price.toFixed(2)}</p>
      `;
      productsContainer.appendChild(card);
    });
  } catch (error) {
    productsContainer.innerHTML = "<p>Erro ao carregar produtos.</p>";
    console.error(error);
  }
}

loadProducts();