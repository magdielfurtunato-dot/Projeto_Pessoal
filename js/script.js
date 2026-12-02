
const API = "https://6abd960e5121d616d90cf566.mockapi.io/Guitarras/Historico";

// MODAIS
const modalCadastro = document.getElementById("modalCadastro");
const modalHistorico = document.getElementById("modalHistorico");

// BOTÕES
const abrirCadastro = document.getElementById("abrirModal");
const fecharCadastro = document.getElementById("fecharModal");

const abrirHistorico = document.getElementById("historico");
const fecharHistorico = document.getElementById("fecharHistorico");

// FORMULÁRIO
const form = document.getElementById("formGuitarra");
const container = document.getElementById("guitarras");


abrirCadastro.addEventListener("click", () => {
    modalHistorico.style.display = "none";
    modalCadastro.style.display = "flex";
});

fecharCadastro.addEventListener("click", () => {
    modalCadastro.style.display = "none";
});

abrirHistorico.addEventListener("click", () => {
    modalCadastro.style.display = "none";
    modalHistorico.style.display = "flex";

    buscarGuitarras();
});

// botao de fechar historico
fecharHistorico.addEventListener("click", () => {
    modalHistorico.style.display = "none";
});

// botao de fechar 
[modalCadastro, modalHistorico].forEach(modal => {

    modal.addEventListener("click", (event) => {

        if (event.target === modal) {
            modal.style.display = "none";
        }

    });

});


// cadastrar guitarras
form.addEventListener("submit", async (event) => {

    event.preventDefault();

    const guitarra = {
        serie: document.getElementById("serie").value,
        Marca: document.getElementById("Marcas").value,
        Modelo: document.getElementById("modelo").value,
        ano: Number(document.getElementById("ano").value)
    };

    try {

        const resposta = await fetch(API, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(guitarra)

        });

        if (!resposta.ok) {
            throw new Error("Erro ao cadastrar guitarra");
        }

        alert("Guitarra cadastrada com sucesso!");

        form.reset();

        modalCadastro.style.display = "none";

    } catch (erro) {

        console.error(erro);
        alert("Erro ao cadastrar guitarra.");

    }

});

async function buscarGuitarras() {

    container.innerHTML = "Carregando guitarras...";

    try {

        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar guitarras");
        }

        const guitarras = await resposta.json();

        container.innerHTML = "";

        if (guitarras.length === 0) {
            container.textContent = "Nenhuma guitarra cadastrada.";
            return;
        }

        guitarras.forEach(guitarra => {

            const card = document.createElement("div");
            card.classList.add("guitarra-card");

            const titulo = document.createElement("h3");
            titulo.textContent = guitarra.Modelo;

            const serie = document.createElement("p");
            serie.textContent = "Série: " + guitarra.serie;

            const marca = document.createElement("p");
            marca.textContent = "Marca: " + guitarra.Marca;

            const ano = document.createElement("p");
            ano.textContent = "Ano: " + guitarra.ano;

            card.append(titulo, serie, marca, ano);

            container.appendChild(card);

        });

    } catch (erro) {

        console.error(erro);
        container.textContent = "Erro ao carregar guitarras.";

    }

}
