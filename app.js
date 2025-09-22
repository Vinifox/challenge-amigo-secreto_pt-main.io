
// Array para armazenar os nomes dos amigos
let amigos = [];

// Função para adicionar amigo
function adicionarAmigo() {
	// Captura o valor do campo de texto
	const input = document.getElementById('amigo');
	const nome = input.value.trim();

	// Validação: campo não pode estar vazio
	if (nome === "") {
		alert("Por favor, insira um nome.");
		return;
	}

	// Adiciona o nome ao array
	amigos.push(nome);

	// Atualiza a lista na tela
	exibirListaAmigos();

		input.value = "";
	}

	// Função para sortear um amigo aleatoriamente
	function sortearAmigo() {
		// Verifica se há amigos na lista
		if (amigos.length === 0) {
			alert("Adicione pelo menos um amigo antes de sortear.");
			return;
		}

		// Gera um índice aleatório
		const indice = Math.floor(Math.random() * amigos.length);
		const sorteado = amigos[indice];

		// Exibe o resultado na tela
		const resultado = document.getElementById('resultado');
		resultado.innerHTML = `<li>O amigo sorteado foi: <strong>${sorteado}</strong></li>`;

		// Limpa a lista de amigos exibida e o array
		amigos = [];
		exibirListaAmigos();
	}

	// Função para exibir a lista de amigos na tela
	function exibirListaAmigos() {
		const lista = document.getElementById('listaAmigos');
		// Limpa a lista existente
		lista.innerHTML = "";
		// Percorre o array e adiciona cada nome como <li>
		for (let i = 0; i < amigos.length; i++) {
			const li = document.createElement('li');
			li.textContent = amigos[i];
			lista.appendChild(li);
		}
	}
