import { Cliente } from './Cliente';
import { Pedido } from './Pedido';

console.log("--- Iniciando Sistema de E-commerce ---");

// Criando instâncias de Cliente
const cliente1 = new Cliente(1, "Carlos Ferreira", "carlos@email.com");
const cliente2 = new Cliente(2, "Mariana Andrade", "mariana@email.com");

console.log("\n--- Clientes Cadastrados ---");
console.log(cliente1);
console.log(`Email do segundo cliente: ${cliente2.email}`);

// Criando instâncias de Pedido
const pedido1 = new Pedido(101, new Date());
const pedido2 = new Pedido(102, new Date());

console.log("\n--- Pedidos Realizados ---");
console.log(`Total do pedido 1 (inicial): R$ ${pedido1.total.toFixed(2)}`);
// pedido1.total = 100; // ERRO: 'total' é apenas leitura (graças ao getter e private setter implícito)

console.log("\n--- Sistema Finalizado ---");