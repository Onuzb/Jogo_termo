const palavras = ["sagaz", "amago", "exito", "mexer", "termo", "nobre", "algoz", "plena", "etica", "futil", "tenaz", "assim", "vigor", "lapso", "sutil", "aquem", "audaz", "porem", "sanar", "secao", "inato", "cerne", "ideia", "desde", "fosse"];

let palavraSecreta = palavras[Math.floor(Math.random() * palavras.length)].normalize('NFD').replace(/[\u0300-\u036f]/g, ""); // Remove acentos para facilitar
let tentativasRestantes = 6;
let tentativaAtual = 0;

const board = document.getElementById('board');
const input = document.getElementById('guess-input');
const button = document.getElementById('guess-button');
const message = document.getElementById('message');

// Inicializa o tabuleiro
for (let i = 0; i < 6; i++) {
    let row = document.createElement('div');
    row.className = 'row';
    for (let j = 0; j < 5; j++) {
        let tile = document.createElement('div');
        tile.className = 'tile';
        row.appendChild(tile);
    }
    board.appendChild(row);
}

function fazerPalpite() {
    let palpite = input.value.toLowerCase();
    
    if (palpite.length !== 5) {
        message.innerText = "A palavra deve ter 5 letras!";
        return;
    }

    const rows = document.getElementsByClassName('row');
    const tiles = rows[tentativaAtual].children;

    for (let i = 0; i < 5; i++) {
        let letra = palpite[i];
        tiles[i].innerText = letra;

        if (letra === palavraSecreta[i]) {
            tiles[i].classList.add('correct');
        } else if (palavraSecreta.includes(letra)) {
            tiles[i].classList.add('present');
        } else {
            tiles[i].classList.add('absent');
        }
    }

    if (palpite === palavraSecreta) {
        message.innerText = "Parabéns! Você acertou!";
        input.disabled = true;
        button.disabled = true;
    } else {
        tentativaAtual++;
        if (tentativaAtual === 6) {
            message.innerText = `Fim de jogo! A palavra era: ${palavraSecreta.toUpperCase()}`;
            input.disabled = true;
        }
    }
    input.value = "";
}

button.addEventListener('click', fazerPalpite);
input.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') fazerPalpite();
});