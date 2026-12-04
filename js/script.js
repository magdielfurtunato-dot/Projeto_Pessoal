
const API = "https://6abd960e5121d616d90cf566.mockapi.io/Guitarras/Historico";

// MODAIS
const modalCadastro = document.getElementById("modalCadastro");
const modalHistorico = document.getElementById("modalHistorico");
const modalExcluir = document.getElementById("modalExcluir");

// BOTÕES DE ABRIR
const abrirCadastro = document.getElementById("abrirModal");
const abrirHistorico = document.getElementById("historico");
const abrirExcluir = document.getElementById("excluirguitar");

// BOTÕES DE FECHAR
const fecharCadastro = document.getElementById("fecharModal");
const fecharHistorico = document.getElementById("fecharHistorico");
const fecharExcluir = document.getElementById("fecharExcluir");

// FORMULÁRIO E LISTA
const form = document.getElementById("formGuitarra");
const container = document.getElementById("guitarras");

// ABRIR MODAIS
abrirCadastro.addEventListener("click", () => {
    fecharTodos();
    modalCadastro.style.display = "flex";
});

abrirHistorico.addEventListener("click", () => {
    fecharTodos();
    modalHistorico.style.display = "flex";
    buscarGuitarras();
});

abrirExcluir.addEventListener("click", () => {
    fecharTodos();
    modalExcluir.style.display = "flex";
    buscarGuitarrasExcluir();
});

// FECHAR MODAIS
fecharCadastro.addEventListener("click", () => {
    modalCadastro.style.display = "none";
});

fecharHistorico.addEventListener("click", () => {
    modalHistorico.style.display = "none";
});

fecharExcluir.addEventListener("click", () => {
    modalExcluir.style.display = "none";
});

// FECHAR TODOS
function fecharTodos() {
    modalCadastro.style.display = "none";
    modalHistorico.style.display = "none";
    modalExcluir.style.display = "none";
}

// FECHAR CLICANDO FORA
[modalCadastro, modalHistorico, modalExcluir].forEach(modal => {
    modal.addEventListener("click", (event) => {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});

// CADASTRAR GUITARRA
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
            throw new Error("Erro ao cadastrar");
        }

        alert("Guitarra cadastrada com sucesso!");

        form.reset();
        modalCadastro.style.display = "none";

    } catch (erro) {
        console.error(erro);
        alert("Erro ao cadastrar guitarra.");
    }
});

// BUSCAR GUITARRAS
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

        guitarras.forEach((guitarra) => {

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

        container.textContent = "Não foi possível carregar as guitarras.";

    }

}

// LISTAR GUITARRAS PARA EXCLUSÃO
async function buscarGuitarrasExcluir() {
    const conteudoExcluir = document.querySelector(".Conteudo-excluir");

    // Mantém o título e o botão de fechar
    conteudoExcluir.querySelectorAll(".lista-excluir").forEach(el => el.remove());

    const lista = document.createElement("div");
    lista.classList.add("lista-excluir");
    lista.textContent = "Carregando guitarras...";

    conteudoExcluir.appendChild(lista);

    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar guitarras");
        }

        const guitarras = await resposta.json();
        lista.innerHTML = "";

        if (guitarras.length === 0) {
            lista.textContent = "Nenhuma guitarra cadastrada.";
            return;
        }

        guitarras.forEach(guitarra => {
            const item = document.createElement("div");
            item.classList.add("item-excluir");

            const texto = document.createElement("span");
            texto.textContent =
                `${guitarra.Modelo} - ${guitarra.Marca} - Série: ${guitarra.serie}`;

            const botao = document.createElement("button");
            botao.textContent = "Excluir";

            botao.addEventListener("click", () => {
                excluirGuitarra(guitarra.id);
            });

            item.append(texto, botao);
            lista.appendChild(item);
        });

    } catch (erro) {
        console.error(erro);
        lista.textContent = "Erro ao carregar guitarras.";
    }
}

// EXCLUIR GUITARRA
async function excluirGuitarra(id) {
    const confirmar = confirm("Tem certeza que deseja excluir esta guitarra?");

    if (!confirmar) return;

    try {
        const resposta = await fetch(`${API}/${id}`, {
            method: "DELETE"
        });

        if (!resposta.ok) {
            throw new Error("Erro ao excluir guitarra");
        }

        alert("Guitarra excluída com sucesso!");

        buscarGuitarrasExcluir();

    } catch (erro) {
        console.error(erro);
        alert("Erro ao excluir guitarra.");
    }
}
