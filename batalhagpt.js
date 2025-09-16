// Importa o módulo readline para ler entrada do jogador via terminal
const readline = require('readline');

// Cria interface de entrada e saída do terminal
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Tamanho do tabuleiro 5x5
const SIZE = 5;

// Número máximo de tiros que o jogador pode dar
const MAX_TURNS = 10;

// Cria um tabuleiro vazio 5x5 preenchido com "-"
function createBoard() {
    const board = [];
    for (let i = 0; i < SIZE; i++) {
        board.push(new Array(SIZE).fill('-'));
    }
    return board;
}

// Exibe o tabuleiro no terminal
function printBoard(board) {
    console.log('\nTabuleiro:');
    for (let row of board) {
        console.log(row.join(' '));
    }
}

// Gera um navio de 3 posições consecutivas (horizontal ou vertical) no tabuleiro da máquina
function generateShip() {
    const ship = [];

    // Define se o navio será horizontal ou vertical
    const isHorizontal = Math.random() < 0.5;

    if (isHorizontal) {
        const row = Math.floor(Math.random() * SIZE);
        const startCol = Math.floor(Math.random() * (SIZE - 2));
        for (let i = 0; i < 3; i++) {
            ship.push([row, startCol + i]);
        }
    } else {
        const col = Math.floor(Math.random() * SIZE);
        const startRow = Math.floor(Math.random() * (SIZE - 2));
        for (let i = 0; i < 3; i++) {
            ship.push([startRow + i, col]);
        }
    }

    return ship;
}

// Verifica se uma coordenada já foi atingida
function wasAlreadyTried(board, row, col) {
    return board[row][col] === 'X' || board[row][col] === 'O';
}

// Verifica se o tiro acertou alguma parte do navio
function isHit(ship, row, col) {
    return ship.some(pos => pos[0] === row && pos[1] === col);
}

// Marca o tiro no tabuleiro como acerto ('X') ou erro ('O')
function markShot(board, row, col, hit) {
    board[row][col] = hit ? 'X' : 'O';
}

// Remove a parte acertada do navio
function updateShip(ship, row, col) {
    return ship.filter(pos => !(pos[0] === row && pos[1] === col));
}

// Início do jogo
function startGame() {
    let board = createBoard(); // tabuleiro do jogador
    let ship = generateShip(); // navio da máquina
    let turns = 0;

    console.log('Bem-vindo ao Batalha Naval 5x5!');
    console.log('Você tem 10 tiros para afundar o navio inimigo de 3 espaços.');
    printBoard(board);

    // Função principal para cada rodada
    function playTurn() {
        if (turns >= MAX_TURNS) {
            console.log('\n💥 Fim do jogo! Você usou todos os seus tiros.');
            console.log('O navio estava nas posições: ', ship.map(pos => `[${pos[0]},${pos[1]}]`).join(', '));
            rl.close();
            return;
        }

        // Solicita linha ao jogador
        rl.question(`\n[${turns + 1}/${MAX_TURNS}] Digite a LINHA (0 a 4): `, (rowInput) => {
            const row = parseInt(rowInput);

            if (isNaN(row) || row < 0 || row >= SIZE) {
                console.log('❌ Linha inválida. Tente novamente.');
                return playTurn();
            }

            // Solicita coluna ao jogador
            rl.question('Digite a COLUNA (0 a 4): ', (colInput) => {
                const col = parseInt(colInput);

                if (isNaN(col) || col < 0 || col >= SIZE) {
                    console.log('❌ Coluna inválida. Tente novamente.');
                    return playTurn();
                }

                if (wasAlreadyTried(board, row, col)) {
                    console.log('⚠️ Você já tentou essa posição. Escolha outra.');
                    return playTurn();
                }

                turns++; // Incrementa o número de tiros usados

                if (isHit(ship, row, col)) {
                    console.log('🎯 ACERTOU!');
                    markShot(board, row, col, true);
                    ship = updateShip(ship, row, col);
                } else {
                    console.log('💦 Água...');
                    markShot(board, row, col, false);
                }

                printBoard(board);

                // Verifica se todas as partes do navio foram atingidas
                if (ship.length === 0) {
                    console.log('\n🏆 PARABÉNS! Você afundou o navio inimigo!');
                    rl.close();
                } else {
                    playTurn(); // Próxima rodada
                }
            });
        });
    }

    playTurn(); // Começa o jogo
}

// Chama a função principal
startGame();
