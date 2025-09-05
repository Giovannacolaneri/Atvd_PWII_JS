import { Produtos } from "./produtos.js";
import { ProdutosPromocionais } from "./ProdutosPromocionais.js";

// instanciando os objetos
let p1 = new Produtos("Batom", "Avon", 30.99, 12);

let p2 = new Produtos("Rimel", "Ruby Rose", 12.99, 30);

let p3 = new Produtos("Blush", "Oceanne", 60.0, 10);

//instancia do produto promocional
let promo1 = new ProdutosPromocionais("Sombra", "RareBeauty", 200.0, 10, 20); 


// Métodos
console.log(p1.exibirInfo());
console.log(p2.exibirInfo());
console.log(p3.exibirInfo());
console.log(promo1.exibirInfo());
console.log(promo1.precoComDesconto()); 


console.log(p1.addEstoque(3));      
console.log(p2.removerEstoque(5));  
p3.preco = 50;                      
p1.nome = "Batom Matte";        

promo1.addEstoque(5);
promo1.desconto = 25; 

console.log(promo1.precoComDesconto());
console.log("\nApós atualizações:");
console.log(p1.exibirInfo());
console.log(p2.exibirInfo());
console.log(p3.exibirInfo());
