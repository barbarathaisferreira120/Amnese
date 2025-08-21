document.getElementById("formEmprego").addEventListener("submit", function (e) {
  e.preventDefault();

  const camposObrigatorios = [
    "nome", "cidade", "bairro", "rua", "numero",
    "email", "telefone", "especialidade", "experiencia",
    "disponibilidade", "local", "ensinoMedio", "posGraduacao"
  ];

  let valido = true;

  camposObrigatorios.forEach(id => {
    if (!document.getElementById(id).value.trim()) {
      valido = false;
    }
  });

  const pos = document.getElementById("posGraduacao").value;
  const campoPos = document.getElementById("qualPos");
  if (pos === "sim" && !campoPos.value.trim()) {
    valido = false;
  }

  if (!valido) {
    alert("Preencha todos os campos obrigatórios corretamente.");
    return;
  }

  const nome = document.getElementById("nome").value;
  document.getElementById("mensagem").textContent = `Obrigado, ${nome}! Formulário enviado com sucesso.`;

  document.getElementById("formEmprego").reset();
  document.getElementById("campoPos").style.display = "none";
});

function mostrarCampoPos() {
  const posGraduacao = document.getElementById("posGraduacao").value;
  const campo = document.getElementById("campoPos");
  campo.style.display = posGraduacao === "sim" ? "block" : "none";
}
