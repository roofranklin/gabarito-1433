import { Cliente } from './Cliente';
import { Pedido } from './Pedido';
import { ItemPedido } from './ItemPedido';

console.log("--- Iniciando Sistema de E-commerce ---");

// Criando instâncias de Cliente
const cliente1 = new Cliente(1, "Carlos Ferreira", "carlos@email.com");
const cliente2 = new Cliente(2, "Mariana Andrade", "mariana@email.com");

console.log("\n--- Clientes Cadastrados ---");
console.log(cliente1);
console.log(`Email do segundo cliente: ${cliente2.email}`);

// Criando instâncias de ItemPedido
const item1 = new ItemPedido("Placa de Vídeo", 3500, 1);
const item2 = new ItemPedido("Mouse Gamer", 150, 2);
const item3 = new ItemPedido("Teclado Mecânico", 300, 1);
const item4 = new ItemPedido("Monitor 4K", 1200, 1);

// Criando instâncias de Pedido
const pedido1 = new Pedido(101, new Date(), cliente1);
const pedido2 = new Pedido(102, new Date(), cliente2);

// Associando itens aos pedidos
pedido1.adicionarItem(item1);
pedido1.adicionarItem(item2);
pedido2.adicionarItem(item3);
pedido2.adicionarItem(item4);

// Associando pedidos aos clientes
cliente1.pedidos.push(pedido1);
cliente2.pedidos.push(pedido2);

console.log("\n--- Pedidos Realizados ---");
console.log(`Total do pedido 1: R$ ${pedido1.total.toFixed(2)}`);
// pedido1.total = 100; // ERRO: 'total' é apenas leitura (graças ao getter sem setter)

console.log("\n--- Verificando Conexões ---");
console.log("Cliente 1 com pedidos:");
console.log(cliente1);
console.log("\nResumo do Pedido 1:");
console.log(pedido1.obterResumo());

console.log("\n--- Sistema Finalizado ---");