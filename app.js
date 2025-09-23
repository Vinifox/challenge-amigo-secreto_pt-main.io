let amigos = [];

const input = document.getElementById('amigo');
input.addEventListener('keypress', function (event) {
    if (event.key === 'Enter') {
        adicionarAmigo();
    }
});

function adicionarAmigo() {
    const nome = input.value.trim();

    if (nome === "") {
        alert("Por favor, insira um nome.");
        return;
    }

    if (amigos.includes(nome)) {
        alert("Este nome já foi adicionado.");
        return;
    }

    amigos.push(nome);
    exibirListaAmigos();
    input.value = "";

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = "";
}

function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um amigo antes de sortear.");
        return;
    }

    const indice = Math.floor(Math.random() * amigos.length);
    const sorteado = amigos[indice];

    const resultado = document.getElementById('resultado');
    resultado.innerHTML = `<li>O amigo sorteado foi: <strong>${sorteado}</strong></li>`;

    amigos = [];
    exibirListaAmigos();
}

function exibirListaAmigos() {
    const lista = document.getElementById('listaAmigos');
    lista.innerHTML = "";
    for (let i = 0; i < amigos.length; i++) {
        const li = document.createElement('li');
        li.textContent = amigos[i];
        lista.appendChild(li);
    }
}
