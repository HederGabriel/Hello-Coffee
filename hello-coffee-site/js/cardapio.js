
const produtos = [

    {
        nome: "Ice Caramelo",
        categoria: "gelados",
        descricao: "Café gelado com leite e calda de caramelo.",
        preco: 16.00,
        imagem: "caramelo.jpeg"
    },

    {
        nome: "Ice Matcha Latte",
        categoria: "gelados",
        descricao: "Matcha combinado com leite gelado.",
        preco: 18.00,
        imagem: "matcha.jpeg"
    },

    {
        nome: "Strawberry Juice",
        categoria: "gelados",
        descricao: "Suco refrescante de morango.",
        preco: 12.00,
        imagem: "morango.jpeg"
    },

    {
        nome: "Orange Juice",
        categoria: "gelados",
        descricao: "Suco natural de laranja.",
        preco: 10.00,
        imagem: "laranja.jpeg"
    },

    {
        nome: "Frappe",
        categoria: "gelados",
        descricao: "Bebida cremosa batida com gelo.",
        preco: 18.00,
        imagem: "chocolate.jpeg"
    },

    {
        nome: "Espresso",
        categoria: "quentes",
        descricao: "Café concentrado, intenso e aromático.",
        preco: 7.00,
        imagem: "espresso.jpeg"
    },

    {
        nome: "Americano",
        categoria: "quentes",
        descricao: "Espresso suavizado com água quente.",
        preco: 9.00,
        imagem: "hot americano.jpeg"
    },

    {
        nome: "Cappuccino",
        categoria: "quentes",
        descricao: "Café com leite vaporizado e espuma cremosa.",
        preco: 14.00,
        imagem: "cappucino.jpeg"
    },

    {
        nome: "Latte",
        categoria: "quentes",
        descricao: "Espresso com leite vaporizado.",
        preco: 14.00,
        imagem: "latte.jpeg"
    },

    {
        nome: "Hot Chocolate",
        categoria: "quentes",
        descricao: "Chocolate quente e cremoso.",
        preco: 15.00,
        imagem: "Hot chocolate.jpeg"
    },

    {
        nome: "Chá",
        categoria: "quentes",
        descricao: "Uma bebida leve e aconchegante.",
        preco: 8.00,
        imagem: "cha.jpeg"
    },

    {
        nome: "Croissant",
        categoria: "doces",
        descricao: "Massa folhada dourada e amanteigada.",
        preco: 12.00,
        imagem: "croissants.jpeg"
    },

    {
        nome: "Torta Doce",
        categoria: "doces",
        descricao: "Deliciosa fatia de torta. Consulte os sabores.",
        preco: 16.00,
        imagem: "torta.jpeg"
    },

    {
        nome: "Bolo do Dia",
        categoria: "doces",
        descricao: "Bolo caseiro com sabor especial do dia.",
        preco: 12.00,
        imagem: "bolo de chocolate.jpeg"
    },

    {
        nome: "Pão de Queijo",
        categoria: "salgados",
        descricao: "Pão de queijo quentinho e macio.",
        preco: 8.00,
        imagem: "Pão de queijo.jpeg"
    },

    {
        nome: "Empada",
        categoria: "salgados",
        descricao: "Massa assada com recheio saboroso.",
        preco: 9.00,
        imagem: "empadas.jpeg"
    },

    {
        nome: "Enroladinho",
        categoria: "salgados",
        descricao: "Salgado assado, macio e saboroso.",
        preco: 9.00,
        imagem: "enroladinho.jpeg"
    }

];

const listaProdutos = document.getElementById("lista-produtos");
const pesquisa = document.getElementById("pesquisa");
const mensagemVazia = document.getElementById("mensagem-vazia");

let categoriaAtual = "todos";

function formatarPreco(preco) {

    return preco.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

}

function mostrarProdutos() {

    const textoPesquisa = pesquisa.value.toLowerCase();

    const produtosFiltrados = produtos.filter(produto => {

        const correspondeCategoria =
            categoriaAtual === "todos" ||
            produto.categoria === categoriaAtual;

        const correspondePesquisa =
            produto.nome.toLowerCase().includes(textoPesquisa);

        return correspondeCategoria && correspondePesquisa;

    });


    listaProdutos.innerHTML = "";


    produtosFiltrados.forEach(produto => {

        listaProdutos.innerHTML += `

            <div class="col-12 col-sm-6 col-lg-4 col-xl-3">

                <div class="card-produto">

                    <div class="foto-produto">

                        <!-- FOTO DO PRODUTO -->
                        <img
                            src="assets/cardapio/${produto.imagem}"
                            alt="${produto.nome}"
                            onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';"
                        >

                        <div class="foto-placeholder" style="display:none">
                            <span class="material-symbols-outlined">
                                add_a_photo
                            </span>
                            Adicione a foto
                        </div>

                    </div>

                    <div class="info-produto">

                        <small>${produto.categoria}</small>

                        <h3>${produto.nome}</h3>

                        <p>${produto.descricao}</p>

                        <span class="preco">
                            ${formatarPreco(produto.preco)}
                        </span>

                    </div>

                </div>

            </div>

        `;

    });


    mensagemVazia.style.display =
        produtosFiltrados.length === 0 ? "block" : "none";

}

const botoesCategoria = document.querySelectorAll(".categoria");

botoesCategoria.forEach(botao => {

    botao.addEventListener("click", () => {

        document.querySelector(".categoria.ativa")
            .classList.remove("ativa");

        botao.classList.add("ativa");

        categoriaAtual = botao.dataset.categoria;

        mostrarProdutos();

    });

});

pesquisa.addEventListener("input", mostrarProdutos);

mostrarProdutos();

document.addEventListener("DOMContentLoaded", () => {
     const paginaAtual = window.location.pathname.split("/").pop() || "index.html";
        document.querySelectorAll(".navbar-nav .nav-link").forEach((link) => {
             const destino = link.getAttribute("href");
        link.classList.toggle("active", destino === paginaAtual);
    });
 });