
const API = "https://6abd960e5121d616d90cf566.mockapi.io/Guitarras/Historico";

// MODAIS
const modalCadastro = document.getElementById("modalCadastro");
const modalHistorico = document.getElementById("modalHistorico");
const modalExcluir = document.getElementById("modalExcluir");
const modalPesquisa = document.getElementById("modalPesquisa");
const modalEditar = document.getElementById("modalEditar");
const modalAlterar = document.getElementById("modalAlterar");

// BOTÕES DE ABRIR
const abrirCadastro = document.getElementById("abrirModal");
const abrirHistorico = document.getElementById("historico");
const abrirExcluir = document.getElementById("excluirguitar");
const abrirPesquisa = document.getElementById("abrirpesquisa");
const abrirModalEditar = document.getElementById("abrirModalEditar");
const fecharModalEditar = document.getElementById("fecharModalEditar");
const fecharModalAlterar = document.getElementById("fecharModalAlterar");

// BOTÕES DE FECHAR
const fecharCadastro = document.getElementById("fecharModal");
const fecharHistorico = document.getElementById("fecharHistorico");
const fecharExcluir = document.getElementById("fecharExcluir");
const fecharPesquisa = document.getElementById("fecharPesquisa");
const listaInstrumentos = document.getElementById("listaInstrumentos");
const formEditar = document.getElementById("formEditar");

// FORMULÁRIO E LISTA
const form = document.getElementById("formGuitarra");
const container = document.getElementById("guitarras");
const campoBusca = document.getElementById("buscarGuitarra");
const btnBuscar = document.getElementById("btnBuscar");
const resultadoPesquisa = document.getElementById("resultadoPesquisa");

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

abrirPesquisa.addEventListener("click", () => {
    fecharTodos();

    modalPesquisa.style.display = "flex";
    campoBusca.focus();
});

// ABRIR MODAL DE EDIÇÃO
abrirModalEditar.addEventListener("click", () => {
    fecharTodos();
    modalEditar.style.display = "flex";
    carregarInstrumentos();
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

fecharPesquisa.addEventListener("click", () => {
    modalPesquisa.style.display = "none";
});

fecharModalEditar.addEventListener("click", () => {
    modalEditar.style.display = "none";
});

fecharModalAlterar.addEventListener("click", () => {
    modalAlterar.style.display = "none";
});

// FECHAR TODOS
function fecharTodos() {
    modalCadastro.style.display = "none";
    modalHistorico.style.display = "none";
    modalExcluir.style.display = "none";
    modalPesquisa.style.display = "none";
    modalEditar.style.display = "none";
    modalAlterar.style.display = "none";
}

// FECHAR CLICANDO FORA
[modalCadastro, modalHistorico, modalExcluir, modalPesquisa].forEach(modal => {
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
        ano: Number(document.getElementById("ano").value),
        captacao: document.getElementById("captacao").value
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

            const captacao = document.createElement("p");
            captacao.textContent = "Captação: " + guitarra.captacao;



            card.append(titulo, serie, marca, ano, captacao);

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

// BOTÃO BUSCAR
btnBuscar.addEventListener("click", buscarInstrumento);

// BUSCAR PRESSIONANDO ENTER
campoBusca.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        buscarInstrumento();
    }
});

// FUNÇÃO DE PESQUISA
async function buscarInstrumento() {

    const pesquisa = campoBusca.value.trim().toLowerCase();

    if (pesquisa === "") {
        resultadoPesquisa.textContent = "Digite um ID, modelo ou marca.";
        return;
    }

    resultadoPesquisa.textContent = "Pesquisando...";

    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar instrumentos");
        }

        const guitarras = await resposta.json();

        const encontrados = guitarras.filter(guitarra => {

            const id = String(guitarra.id).toLowerCase();
            const modelo = String(guitarra.Modelo).toLowerCase();
            const marca = String(guitarra.Marca).toLowerCase();

            return id.includes(pesquisa) ||
                   modelo.includes(pesquisa) ||
                   marca.includes(pesquisa);
        });

        resultadoPesquisa.innerHTML = "";

        if (encontrados.length === 0) {
            resultadoPesquisa.textContent = "Nenhuma guitarra encontrada.";
            return;
        }

        encontrados.forEach(guitarra => {

            const item = document.createElement("li");

            const titulo = document.createElement("h3");
            titulo.textContent = guitarra.Modelo;

            const id = document.createElement("p");
            id.textContent = "ID: " + guitarra.id;

            const marca = document.createElement("p");
            marca.textContent = "Marca: " + guitarra.Marca;

            const serie = document.createElement("p");
            serie.textContent = "Série: " + guitarra.serie;

            const ano = document.createElement("p");
            ano.textContent = "Ano: " + guitarra.ano;

            item.append(titulo, id, marca, serie, ano);

            resultadoPesquisa.appendChild(item);
        });

    } catch (erro) {
        console.error(erro);
        resultadoPesquisa.textContent = "Erro ao pesquisar instrumentos.";
    }
}

async function atualizarTotalGuitarras() {
    const total = document.getElementById("totalGuitarras");

    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar guitarras");
        }

        const guitarras = await resposta.json();

        total.textContent = guitarras.length;

    } catch (erro) {
        console.error(erro);
        total.textContent = "Erro";
    }
}

atualizarTotalGuitarras();

// CARREGAR LISTA DE INSTRUMENTOS PARA EDIÇÃO
async function carregarInstrumentos() {

    listaInstrumentos.innerHTML = "Carregando guitarras...";

    try {
        const resposta = await fetch(API);

        if (!resposta.ok) {
            throw new Error("Erro ao buscar guitarras");
        }

        const guitarras = await resposta.json();

        listaInstrumentos.innerHTML = "";

        if (guitarras.length === 0) {
            listaInstrumentos.textContent = "Nenhuma guitarra cadastrada.";
            return;
        }

        guitarras.forEach(guitarra => {

            const item = document.createElement("div");
            item.classList.add("instrumento-item");

            const texto = document.createElement("div");

            const titulo = document.createElement("h3");
            titulo.textContent = guitarra.Modelo;

            const marca = document.createElement("p");
            marca.textContent = "Marca: " + guitarra.Marca;

            const serie = document.createElement("p");
            serie.textContent = "Série: " + guitarra.serie;

            texto.append(titulo, marca, serie);

            const botao = document.createElement("button");
            botao.textContent = "Editar";

            botao.addEventListener("click", () => {
                abrirEdicao(guitarra);
            });

            item.append(texto, botao);

            listaInstrumentos.appendChild(item);

        });

    } catch (erro) {
        console.error(erro);
        listaInstrumentos.textContent = "Erro ao carregar guitarras.";
    }
}

function abrirEdicao(guitarra) {

    document.getElementById("idEditar").value = guitarra.id;

    document.getElementById("serieEditar").value =
        guitarra.serie;

    document.getElementById("marcaEditar").value =
        guitarra.Marca;

    document.getElementById("modeloEditar").value =
        guitarra.Modelo;

    modalEditar.style.display = "none";
    modalAlterar.style.display = "flex";
}

// SALVAR EDIÇÃO
formEditar.addEventListener("submit", async (event) => {

    event.preventDefault();

    const id = document.getElementById("idEditar").value;

    const guitarraAtualizada = {

        serie: document.getElementById("serieEditar").value,

        Marca: document.getElementById("marcaEditar").value,

        Modelo: document.getElementById("modeloEditar").value,

        ano: Number(document.getElementById("anoEditar").value),

    };

    try {

        const resposta = await fetch(`${API}/${id}`, {

            method: "PUT",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(guitarraAtualizada)

        });

        if (!resposta.ok) {
            throw new Error("Erro ao atualizar guitarra");
        }

        alert("Guitarra atualizada com sucesso!");

        formEditar.reset();

        modalAlterar.style.display = "none";

        atualizarTotalGuitarras();

        // Atualiza a lista do histórico, se estiver aberta
        if (modalHistorico.style.display === "flex") {
            buscarGuitarras();
        }

    } catch (erro) {

        console.error(erro);

        alert("Erro ao atualizar guitarra.");

    }

});