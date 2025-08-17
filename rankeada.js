function calcularRanked(vitorias, derrotas) {
    // Calcula o saldo
    let saldoVitorias = vitorias - derrotas;
    let nivel = "";

    // Estrutura de decisão para definir o nível
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else if (vitorias >= 101) {
        nivel = "Imortal";
    }

    // Retorna o resultado formatado
    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// Exemplo de uso com laço para testar vários jogadores
let jogadores = [
    {vitorias: 5, derrotas: 3},
    {vitorias: 15, derrotas: 10},
    {vitorias: 42, derrotas: 20},
    {vitorias: 75, derrotas: 40},
    {vitorias: 85, derrotas: 30},
    {vitorias: 95, derrotas: 25},
    {vitorias: 120, derrotas: 50}
];

for (let i = 0; i < jogadores.length; i++) {
    let resultado = calcularRanked(jogadores[i].vitorias, jogadores[i].derrotas);
    console.log(resultado);
}
