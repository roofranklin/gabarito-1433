import { Pedido } from './Pedido';
import { ItemPedido } from './ItemPedido';
import { ProdutoFisico } from './ProdutoFisico';
import { ProdutoDigital } from './ProdutoDigital';
import { ClientePessoaFisica } from './ClientePessoaFisica';
import { ClientePessoaJuridica } from './ClientePessoaJuridica';
import { Produto } from './Produto';
import { ClienteBase } from './ClienteBase';

console.log("--- Iniciando Sistema de E-commerce ---");

// Criando instâncias de ClientePessoaFisica e ClientePessoaJuridica
const clientePF = new ClientePessoaFisica(1, "carlos@email.com", "Carlos Ferreira", "123.456.789-00");
const clientePJ = new ClientePessoaJuridica(2, "contato@empresa.com", "Empresa XYZ", "12.345.678/0001-99");

console.log("\n--- Clientes Cadastrados ---");
console.log(clientePF);
console.log(clientePJ);

// Criando instâncias de Produtos
const livro = new ProdutoFisico(1, "O Senhor dos Anéis", 50, "Livro de fantasia", 500);
const ebook = new ProdutoDigital(2, "A Guerra dos Tronos", 30, "Ebook de fantasia", "http://link.com");

// Criando instâncias de ItemPedido
const item1 = new ItemPedido(livro, 1);
const item2 = new ItemPedido(ebook, 1);

// Criando instâncias de Pedido
const pedido1 = new Pedido(101, new Date(), clientePF);
pedido1.adicionarItem(item1);
clientePF.adicionarPedido(pedido1);

const pedido2 = new Pedido(102, new Date(), clientePJ);
pedido2.adicionarItem(item2);
clientePJ.adicionarPedido(pedido2);


console.log("\n--- Testando Acesso aos Atributos ---");
console.log(`Email do Cliente PF: ${clientePF.email}`); // Atributo da classe base
console.log(`CPF do Cliente PF: ${clientePF.cpf}`);     // Atributo da classe filha

console.log(`Email do Cliente PJ: ${clientePJ.email}`);       // Atributo da classe base
console.log(`CNPJ do Cliente PJ: ${clientePJ.cnpj}`);         // Atributo da classe filha

console.log("\n--- Pedidos Realizados ---");
console.log(`Total gasto por ${clientePF.nome}: R$ ${clientePF.calcularTotalGasto().toFixed(2)}`);
console.log(`Total gasto por ${clientePJ.razaoSocial}: R$ ${clientePJ.calcularTotalGasto().toFixed(2)}`);

console.log("\n--- Testando Polimorfismo ---");
const produtoFisico1 = new ProdutoFisico(3, "Cadeira Gamer", 1200, "Cadeira ergonômica para jogos", 15000);
const produtoDigital1 = new ProdutoDigital(4, "Licença Photoshop", 150, "Licença de 1 ano para Adobe Photoshop", "http://link.photoshop.com");

const meusProdutos: Produto[] = [produtoFisico1, produtoDigital1, livro, ebook];

meusProdutos.forEach(p => {
    console.log(p.getDescricaoCompleta());
    // O código aqui não sabe nem se importa com o tipo exato de 'p'.
    // Ele apenas confia que 'p' sabe como se descrever.
});


console.log("\n--- Testando Polimorfismo com Clientes ---");
const clientes: ClienteBase[] = [clientePF, clientePJ];

clientes.forEach(cliente => {
    cliente.exibirInfo();
});


console.log("\n--- Sistema Finalizado ---");