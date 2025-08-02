const nomes = [];

function adicionarNome() {
  const nomeInput = document.getElementById("nomeInput");
  const nome = nomeInput.value.trim();
  if (nome !== "") {
    nomes.push(nome);
    alert(`Nome "${nome}" adicionado com sucesso!`);
    nomeInput.value = "";
  } else {
    alert("Por favor, digite um nome válido.");
  }
}

function listarNomes() {
  const lista = document.getElementById("listaNomes");
  lista.innerHTML = "";
  if (nomes.length === 0) {
    lista.innerHTML = "<li>Nenhum nome cadastrado.</li>";
  } else {
    nomes.forEach(nome => {
      const item = document.createElement("li");
      item.textContent = nome;
      lista.appendChild(item);
    });
  }
}

function buscarNome() {
  const buscaInput = document.getElementById("buscaInput");
  const nomeBusca = buscaInput.value.trim();
  const resultado = document.getElementById("resultadoBusca");

  if (nomeBusca === "") {
    resultado.textContent = "Digite um nome para buscar.";
    resultado.className = "nao-encontrado";
    return;
  }

  if (nomes.includes(nomeBusca)) {
    resultado.textContent = `O nome "${nomeBusca}" foi encontrado na lista.`;
    resultado.className = "encontrado";
  } else {
    resultado.textContent = `O nome "${nomeBusca}" não foi encontrado.`;
    resultado.className = "nao-encontrado";
  }
}