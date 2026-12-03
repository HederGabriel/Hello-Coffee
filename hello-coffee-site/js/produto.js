
// INFORMAÇÕES DO ICED CARAMELO
const produto = {
    nome: "Iced Caramelo",
    categoria: "Bebidas geladas",

    descricao: "Café gelado com leite e um toque irresistível de caramelo. Uma combinação cremosa e refrescante para qualquer momento do dia.",

    preco: 16,

    imagem: "assets/caramelo.jpeg",

    ingredientes: [
        "Espresso",
        "Leite",
        "Calda de caramelo",
        "Gelo"
    ],

    preparo: "Preparado com café espresso, leite gelado, gelo e calda de caramelo, criando uma bebida cremosa e refrescante."
};


// FORMATA O PREÇO
function formatarPreco(preco) {
    return preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// CARREGA AS INFORMAÇÕES NA PÁGINA
document.addEventListener("DOMContentLoaded", function () {

    // Nome
    const nome = document.getElementById("produtoNome");

    if (nome) {
        nome.textContent = produto.nome;
    }

    // Categoria
    const categoria = document.getElementById("produtoCategoria");

    if (categoria) {
        categoria.textContent = produto.categoria;
    }

    // Descrição
    const descricao = document.getElementById("produtoDescricao");

    if (descricao) {
        descricao.textContent = produto.descricao;
    }

    // Preço
    const preco = document.getElementById("produtoPreco");

    if (preco) {
        preco.textContent = formatarPreco(produto.preco);
    }

    // Imagem
    const imagem = document.getElementById("produtoImagem");

    if (imagem) {
        imagem.src = produto.imagem;
        imagem.alt = produto.nome;
    }

    // Ingredientes
    const ingredientes = document.getElementById("produtoIngredientes");

    if (ingredientes) {

        ingredientes.innerHTML = "";

        produto.ingredientes.forEach(ingrediente => {

            const item = document.createElement("li");

            item.textContent = ingrediente;

            ingredientes.appendChild(item);

        });

    }

    // Modo de preparo
    const preparo = document.getElementById("produtoPreparo");

    if (preparo) {
        preparo.textContent = produto.preparo;
    }

});
