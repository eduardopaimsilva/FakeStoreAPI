

// Verifica se o usuário está logado
function checkAuth() {
  const loggedIn = localStorage.getItem("loggedIn");
  if (!loggedIn) {
    window.location.href = "index.html";
  }
}

// Função de logout
function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "index.html";
}

// Ativa botão de logout, se existir
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("logout");
  if (btn) {
    btn.addEventListener("click", logout);
  }
});