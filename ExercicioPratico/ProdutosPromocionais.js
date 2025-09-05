import { Produtos } from "./produtos.js";
export class ProdutosPromocionais extends Produtos {
  #desconto; 

  constructor(nome, marca, preco, estoque, desconto) {
    super(nome, marca, preco, estoque);
    this.#desconto = desconto;
  }

  // metodo
  precoComDesconto() {
    const precoFinal = this.preco * (1 - this.#desconto / 100);
    return `Preço com desconto: R$${precoFinal.toFixed(2)} (${this.#desconto}% off)`;
  }

  // Get
  get desconto() {
     return this.#desconto; 
    }
    //set
  set desconto(novoDesconto) {
    if (novoDesconto >= 0 && novoDesconto <= 100) this.#desconto = novoDesconto;
    else console.log("Desconto inválido!");
  }
}