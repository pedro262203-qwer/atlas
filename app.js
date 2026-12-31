const chat = document.getElementById("chat");
const mensagem = document.getElementById("mensagem");
const notas = document.getElementById("notas");
const status = document.getElementById("status");

function escapar(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

function enviar() {
  const texto = mensagem.value.trim();
  if (!texto) return;

  chat.innerHTML += `
    <p><strong>Você:</strong> ${escapar(texto)}</p>
    <p><strong>ATLAS:</strong> Ainda não estou conectado a uma IA.</p>
  `;

  mensagem.value = "";
  chat.scrollTop = chat.scrollHeight;
}

function salvar() {
  localStorage.setItem("atlas_notas", notas.value);
  status.textContent = "Notas salvas neste navegador.";
}

notas.value = localStorage.getItem("atlas_notas") || "";
