
// LISTA DE PRODUTOS
const produtos = [
    {
        nome: "Ice Caramelo",
        categoria: "Gelados",
        descricao: "Café gelado com leite e caramelo.",
        preco: 16,
        imagem: "assets/cardapio/caramelo.jpeg"
    },
    {
        nome: "Ice Matcha Latte",
        categoria: "Gelados",
        descricao: "Matcha com leite e gelo.",
        preco: 18,
        imagem: "assets/cardapio/matcha.jpeg"
    },
    {
        nome: "Strawberry Juice",
        categoria: "Sucos",
        descricao: "Suco refrescante de morango.",
        preco: 12,
        imagem: "assets/cardapio/morango.jpeg"
    },
    {
        nome: "Orange Juice",
        categoria: "Sucos",
        descricao: "Suco natural de laranja.",
        preco: 10,
        imagem: "assets/cardapio/laranja.jpeg"
    },
    {
        nome: "Frappe",
        categoria: "Gelados",
        descricao: "Bebida cremosa e gelada de chocolate.",
        preco: 18,
        imagem: "assets/cardapio/chocolate.jpeg"
    },
    {
        nome: "Espresso",
        categoria: "Quentes",
        descricao: "Café espresso intenso.",
        preco: 7,
        imagem: "assets/cardapio/espresso.jpeg"
    },
    {
        nome: "Americano",
        categoria: "Quentes",
        descricao: "Espresso diluído em água quente.",
        preco: 9,
        imagem: "assets/cardapio/hot americano.jpeg"
    },
    {
        nome: "Cappuccino",
        categoria: "Quentes",
        descricao: "Café com leite vaporizado e espuma.",
        preco: 14,
        imagem: "assets/cardapio/cappuccino.jpeg"
    },
    {
        nome: "Latte",
        categoria: "Quentes",
        descricao: "Café espresso com leite cremoso.",
        preco: 14,
        imagem: "assets/cardapio/latte.jpeg"
    },
    {
        nome: "Hot Chocolate",
        categoria: "Quentes",
        descricao: "Chocolate quente e cremoso.",
        preco: 15,
        imagem: "assets/cardapio/hot chocolate.jpeg"
    },
    {
        nome: "Chá",
        categoria: "Quentes",
        descricao: "Chá preparado na hora.",
        preco: 8,
        imagem: "assets/cardapio/cha.jpeg"
    },
    {
        nome: "Croissant",
        categoria: "Comidas",
        descricao: "Massa folhada leve e crocante.",
        preco: 12,
        imagem: "assets/cardapio/croissants.jpeg"
    },
    {
        nome: "Torta Doce",
        categoria: "Comidas",
        descricao: "Uma deliciosa fatia de torta.",
        preco: 16,
        imagem: "assets/cardapio/torta.jpeg"
    },
    {
        nome: "Bolo do Dia",
        categoria: "Comidas",
        descricao: "Bolo caseiro preparado especialmente para você.",
        preco: 12,
        imagem: "assets/cardapio/bolo de chocolate.jpeg"
    },
    {
        nome: "Pão de Queijo",
        categoria: "Comidas",
        descricao: "Pão de queijo quentinho e macio.",
        preco: 8,
        imagem: "assets/cardapio/Pão de queijo.jpeg"
    },
    {
        nome: "Empada",
        categoria: "Comidas",
        descricao: "Empada com massa leve e recheio saboroso.",
        preco: 9,
        imagem: "assets/cardapio/empadas.jpeg"
    },
    {
        nome: "Enroladinho",
        categoria: "Comidas",
        descricao: "Salgado assado e delicioso.",
        preco: 9,
        imagem: "assets/cardapio/enroladinho.jpeg"
    }
];


// FUNÇÃO PARA FORMATAR O PREÇO
function formatarPreco(preco) {
    return preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}


// FUNÇÃO PARA MOSTRAR OS PRODUTOS
function mostrarProdutos(lista = produtos) {

    const container = document.getElementById("lista-produtos");

    if (!container) {
        console.error("Elemento listaProdutos não encontrado.");
        return;
    }

    // Limpa os produtos anteriores
    container.innerHTML = "";

    // Percorre a lista de produtos
    lista.forEach(produto => {

        // Verifica se é o Ice Caramelo
        const linkProduto = produto.nome === "Ice Caramelo";

        // Cria a coluna do produto
        const card = document.createElement("div");

        card.className = "col-12 col-sm-6 col-lg-4";

        // Monta o conteúdo do card
        card.innerHTML = `

            ${linkProduto ? '<a href="produto.html" class="produto-link">' : ''}

                <div class="card-produto">

                    <div class="foto-produto">

                        <img
                            src="${produto.imagem}"
                            alt="${produto.nome}"
                            onerror="this.style.display='none'"
                        >

                    </div>

                    <div class="info-produto">

                        <span class="categoria-produto">
                            ${produto.categoria}
                        </span>

                        <h3>${produto.nome}</h3>

                        <p>${produto.descricao}</p>

                        <div class="preco">
                            ${formatarPreco(produto.preco)}
                        </div>

                        ${linkProduto ? `
                            <span class="ver-detalhes">

                                Ver detalhes

                                <span class="material-symbols-outlined">
                                    arrow_forward
                                </span>

                            </span>
                        ` : ''}

                    </div>

                </div>

            ${linkProduto ? '</a>' : ''}

        `;

        // Adiciona o card ao catálogo
        container.appendChild(card);

    });

}


// FUNÇÃO PARA FILTRAR OS PRODUTOS
function filtrarProdutos(categoria) {

    // Se selecionar Todos, mostra todos os produtos
    if (categoria === "Todos") {

        mostrarProdutos();

        return;
    }

    // Filtra os produtos pela categoria
    const produtosFiltrados = produtos.filter(produto => {

        return produto.categoria === categoria;

    });

    // Mostra somente os produtos filtrados
    mostrarProdutos(produtosFiltrados);

}


// CARREGA OS PRODUTOS AO ABRIR A PÁGINA
document.addEventListener("DOMContentLoaded", function () {

    mostrarProdutos();

});
