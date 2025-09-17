import { ClienteBase } from './ClienteBase';
import { ItemPedido } from './ItemPedido';

export class Pedido {
    private _total: number = 0;
    private _status: string = "pendente";

    public cliente: ClienteBase;
    private _itens: ItemPedido[] = [];

    constructor(
        public id: number,
        public data: Date,
        cliente: ClienteBase
    ) {
        this.cliente = cliente;
        console.log(`Pedido #${this.id} criado na data ${this.data.toLocaleDateString()}`);
    }

    public adicionarItem(item: ItemPedido): void {
        this._itens.push(item);
        this.atualizarTotal();
    }

    private atualizarTotal(): void {
        let totalCalculado = 0;
        for (const item of this._itens) {
            totalCalculado += item.calcularSubtotal();
        }
        this._total = totalCalculado;
    }

    public get total(): number {
        return this._total;
    }

    public obterResumo(): string {
        let nomeCliente: string;
        if ('nome' in this.cliente) {
            nomeCliente = (this.cliente as any).nome;
        } else if ('razaoSocial' in this.cliente) {
            nomeCliente = (this.cliente as any).razaoSocial;
        } else {
            nomeCliente = 'Cliente desconhecido';
        }

        let resumo = `Pedido #${this.id} - Cliente: ${nomeCliente}\n`;
        resumo += `Data: ${this.data.toLocaleDateString()}\n`;
        resumo += `Itens:\n`;
        for (const item of this._itens) {
            resumo += `  - ${item.nomeProduto}: ${item.quantidade} x R$ ${item.valorUnitario.toFixed(2)} = R$ ${item.calcularSubtotal().toFixed(2)}\n`;
        }
        resumo += `Total: R$ ${this.total.toFixed(2)}`;
        return resumo;
    }

    public pagar(): void {
        this._status = "pago";
    }

    public enviar(): void {
        if (this._status === "pago") {
            this._status = "enviado";
        }
    }

    public entregar(): void {
        if (this._status === "enviado") {
            this._status = "entregue";
        }
    }

    public get status(): string {
        return this._status;
    }

    public toJSON() {
        return {
            id: this.id,
            data: this.data,
            status: this._status,
            total: this.total,
            itens: this._itens.map(item => item.toJSON())
        };
    }

    // public static fromData(data: any, cliente: Cliente): Pedido {
    //     const novoPedido = new Pedido(data.id, new Date(data.data), cliente);
    //     // A lógica de desserialização dos itens precisaria ser mais complexa
    //     // para identificar o tipo de produto (Fisico ou Digital) e recriá-lo.
    //     // const itens = data.itens.map((itemData: any) => ItemPedido.fromData(itemData));
    //     // itens.forEach((item: ItemPedido) => novoPedido.adicionarItem(item));
    //     return novoPedido;
    // }
}