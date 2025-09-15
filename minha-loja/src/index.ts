import { Cliente } from './Cliente';
import { Pedido } from './Pedido';
import { ItemPedido } from './ItemPedido';
import { ProdutoFisico } from './ProdutoFisico';
import { ProdutoDigital } from './ProdutoDigital';

console.log("--- Iniciando Sistema de E-commerce ---");

// Criando instâncias de Cliente
const cliente1 = new Cliente(1, "Carlos Ferreira", "carlos@email.com");
const cliente2 = new Cliente(2, "Mariana Andrade", "mariana@email.com");

console.log("\n--- Clientes Cadastrados ---");
console.log(cliente1);
console.log(`Email do segundo cliente: ${cliente2.email}`);

// Criando instâncias de Produtos
const livro = new ProdutoFisico(1, "O Senhor dos Anéis", 50, "Livro de fantasia", 500);
const ebook = new ProdutoDigital(2, "A Guerra dos Tronos", 30, "Ebook de fantasia", "http://link.com");
const placaDeVideo = new ProdutoFisico(3, "Placa de Vídeo", 3500, "Placa de vídeo para jogos", 1000);
const mouseGamer = new ProdutoFisico(4, "Mouse Gamer", 150, "Mouse para jogos", 200);

// Criando instâncias de ItemPedido
const item1 = new ItemPedido(placaDeVideo, 1);
const item2 = new ItemPedido(mouseGamer, 2);
const item3 = new ItemPedido(livro, 1);
const item4 = new ItemPedido(ebook, 1);


// Criando instâncias de Pedido
const pedido1 = new Pedido(101, new Date(), cliente1);
const pedido2 = new Pedido(102, new Date(), cliente2);

// Associando itens aos pedidos
pedido1.adicionarItem(item1);
pedido1.adicionarItem(item2);
pedido2.adicionarItem(item3);
pedido2.adicionarItem(item4);

// Associando pedidos aos clientes
cliente1.adicionarPedido(pedido1);
cliente2.adicionarPedido(pedido2);

console.log("\n--- Pedidos Realizados ---");
console.log(`Total do pedido 1: R$ ${pedido1.total.toFixed(2)}`);
// pedido1.total = 100; // ERRO: 'total' é apenas leitura (graças ao getter sem setter)

console.log("\n--- Verificando Conexões ---");
console.log("Cliente 1 com pedidos:");
console.log(cliente1);
console.log("\nResumo do Pedido 1:");
console.log(pedido1.obterResumo());

// O teste de validação de valor negativo foi removido pois agora o preço está encapsulado no Produto.
// A validação de quantidade negativa permanece.
console.log("\n--- Testando Validações do ItemPedido ---");
console.log("\nTentando atribuir quantidade negativa a um item existente...");
console.log(`Quantidade original do item2: ${item2.quantidade}`);
item2.quantidade = -5; // Deve mostrar a mensagem de erro
console.log(`Quantidade do item2 após tentativa de alteração: ${item2.quantidade}`);


console.log("\n--- Testando Novas Funcionalidades ---");
console.log(`Total gasto por ${cliente1.nome}: R$ ${cliente1.calcularTotalGasto().toFixed(2)}`);

console.log(`\nStatus inicial do pedido 1: ${pedido1.status}`);
pedido1.pagar();
console.log(`Status após pagar: ${pedido1.status}`);
pedido1.enviar();
console.log(`Status após enviar: ${pedido1.status}`);
pedido1.entregar();
console.log(`Status após entregar: ${pedido1.status}`);

console.log("\n--- Testando Validações do Cliente ---");
console.log("Tentando criar cliente com nome inválido...");
const clienteInvalido1 = new Cliente(3, "A", "ana@email.com");

console.log("\nTentando criar cliente com email inválido...");
const clienteInvalido2 = new Cliente(4, "Beatriz", "beatrizemail.com");

console.log("\nTentando alterar para um nome inválido...");
const clienteValido = new Cliente(5, "Eduardo", "edu@email.com");
console.log(`Nome original: ${clienteValido.nome}`);
clienteValido.nome = "E";
console.log(`Nome após tentativa de alteração: ${clienteValido.nome}`);


console.log("\n--- Testando Serialização ---");
const jsonPedido = JSON.stringify(pedido1, null, 2);
console.log(jsonPedido);
console.log("\n--- Sistema Finalizado ---");

// A desserialização precisaria ser refatorada para lidar com a nova estrutura de produtos,
// o que foge ao escopo deste exercício.
// console.log("\n--- Testando Desserialização ---");
// const dadosDoServidor = JSON.parse(jsonPedido);
// const pedidoRecriado = Pedido.fromData(dadosDoServidor, cliente1);
// console.log(pedidoRecriado);
// console.log(`Total do pedido recriado: R$ ${pedidoRecriado.total.toFixed(2)}`);

console.log("\n--- Testando Serialização/Desserialização do Cliente ---");
const clienteOriginal = new Cliente(10, "Joana Silva", "joana@email.com");
const jsonCliente = JSON.stringify(clienteOriginal.toJSON(), null, 2);
console.log("Cliente Serializado:");
console.log(jsonCliente);

const clienteRecriado = Cliente.fromJSON(jsonCliente);
console.log("\nCliente Recriado a partir do JSON:");
console.log(clienteRecriado);

console.log("\n--- Testando Atualização Parcial e Validações ---");
const patchData = { email: "novoemail.invalido", nome: "J" };
console.log(`\nAplicando atualizações: ${JSON.stringify(patchData)}`);
clienteRecriado.aplicarAtualizacoes(patchData);
console.log("\nCliente após tentativa de atualização com dados inválidos:");
console.log(clienteRecriado);