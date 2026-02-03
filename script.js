// ================================
// LISTA DE SERVIÇOS DA BARBEARIA
// Cada objeto representa um serviço oferecido
// ===============================
// ================================
// LISTA DE SERVIÇOS DA BARBEARIA
// Cada objeto representa um serviço oferecido
// ================================
const listaProdutos = [
  { id: 1, nome: 'Corte Masculino', preco: 40.00, disponivel: true },
  { id: 2, nome: 'Barba Completa', preco: 30.00, disponivel: true },
  { id: 3, nome: 'Corte + Barba', preco: 65.00, disponivel: false },
  { id: 4, nome: 'Sobrancelha', preco: 15.00, disponivel: true },
  { id: 5, nome: 'Hidratação Capilar', preco: 25.00, disponivel: false },
];

// ================================
// FILTER
// Filtra apenas os serviços disponíveis (true)
// ================================
// Arrow Function usada para verificar se o serviço está disponível
const produtosEmEstoque = listaProdutos.filter(produto => produto.disponivel);

// ================================
// MAP
// Aplica desconto de 10% para clientes VIP
// Usa Spread Operator para copiar o objeto original
// ================================
const produtosComDesconto = produtosEmEstoque.map(produto => {
  return {
    ...produto,                 // copia todas as propriedades do produto
    precoFinal: produto.preco * 0.90 // aplica 10% de desconto
  }
});

console.log(produtosComDesconto);


// ================================
// REDUCE (usando FOR)
// Soma o faturamento total dos serviços com desconto
// ================================
let faturamentoTotalFor = 0;

// Percorre o array somando os preços finais
for (let i = 0; i < produtosComDesconto.length; i++) {
  faturamentoTotalFor += produtosComDesconto[i].precoFinal;
}

console.log(`R$ ${faturamentoTotalFor.toFixed(2)}`);


// ================================
// REDUCE (forma moderna)
// Soma o faturamento total usando reduce
// ================================
// acumulador começa com 0
const faturamentoTotal = produtosComDesconto.reduce((acumulador, item) => {
  return acumulador + item.precoFinal;
}, 0);

console.log(`R$ ${faturamentoTotal.toFixed(2)}`);


// ================================
// RELATÓRIO FINAL
// Exibe informações organizadas no console
// ================================
console.log('--- RELATÓRIO DE VENDAS (BARBEARIA VIP) ---');
console.log(`Serviços analisados: ${produtosComDesconto.length}`);
console.log(`Faturamento Previsto (com desconto fidelidade): R$ ${faturamentoTotal.toFixed(2)}`);