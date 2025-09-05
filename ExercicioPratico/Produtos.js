export class Produtos {
    // atributos privados
    #nome;
    #preco;
    #marca;
    #estoque;
  
    constructor(nome, marca, preco, estoque) {
      this.#nome = nome;
      this.#marca = marca;
      this.#preco = preco;
      this.#estoque = estoque;
    }
  
    // métodos
    exibirInfo() {
      return `Nome do produto: ${this.#nome}
  Marca do produto: ${this.#marca}
  Preço do produto: R$${this.#preco.toFixed(2)}
  Estoque: ${this.#estoque}`;
    }
  
    
    addEstoque() {
      this.#estoque += 1;
      return `Atualização de estoque do Produto: ${this.#nome}: ${this.#estoque}`;
    }
  
    
    removerEstoque() {
      if (this.#estoque > 0) {
        this.#estoque -= 1;
        return `Atualização de estoque do Produto ${this.#nome}: ${this.#estoque} `;
      } else {
        return "Estoque insuficiente!";
      }
    }
  
    // get
    get nome() {
         return this.#nome; 
        }

    get preco() {
         return this.#preco;
         }

    get marca() {
         return this.#marca;
         }

    get estoque() {
         return this.#estoque;
         }
  
    // set
    set nome(novoNome) {
      if (novoNome.trim() !== "") this.#nome = novoNome;
      else console.log("Nome inválido!");
    }
  
    set marca(novaMarca) {
         this.#marca = novaMarca;
         }
  
    set preco(novoPreco) {
      if (novoPreco > 0) this.#preco = novoPreco;
      else console.log("Preço inválido!");
    }
  
    set estoque(novoEstoque) {
      if (novoEstoque >= 0) this.#estoque = novoEstoque;
      else console.log("Estoque inválido!");
    }
  }
  