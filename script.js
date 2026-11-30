
// SELECIONANDO OS ELEMENTOS DO HTML

const entradaTarefa = document.querySelector("#entradaTarefa");
const botaoAdicionar = document.querySelector("#adicionarTarefa");
const listaTarefas = document.querySelector("#listaTarefas");
const contador = document.querySelector("#contador");
const botoesFiltro = document.querySelectorAll(".filtro");

// VARIÁVEIS DO APLICATIVO

let tarefas = JSON.parse(localStorage.getItem("tarefas")) || [];
let filtroAtual = "todas";

// FUNÇÃO PARA SALVAR AS TAREFAS

function salvarTarefas() {

    localStorage.setItem("tarefas", JSON.stringify(tarefas));

}

// FUNÇÃO PARA ADICIONAR UMA TAREFA

function adicionarTarefa() {

    const texto = entradaTarefa.value.trim();

    if (texto === "") {
        alert("Digite uma tarefa primeiro!");
        return;
    }

    const novaTarefa = {
        id: Date.now(),
        texto: texto,
        concluida: false
    };

    tarefas.push(novaTarefa);

    entradaTarefa.value = "";

    salvarTarefas();

    mostrarTarefas();

}

// FUNÇÃO PARA MOSTRAR AS TAREFAS

function mostrarTarefas() {

    listaTarefas.innerHTML = "";

    let tarefasFiltradas = tarefas.filter(tarefa => {

        if (filtroAtual === "pendentes") {
            return !tarefa.concluida;
        }

        if (filtroAtual === "concluidas") {
            return tarefa.concluida;
        }

        return true;

    });

    tarefasFiltradas.forEach(tarefa => {

        const item = document.createElement("li");

        if (tarefa.concluida) {
            item.classList.add("concluida");
        }

        const texto = document.createElement("span");
        texto.textContent = tarefa.texto;

        // MARCAR COMO CONCLUÍDA

        texto.addEventListener("click", () => {

            tarefa.concluida = !tarefa.concluida;

            salvarTarefas();

            mostrarTarefas();

        });

        // BOTÃO DE EXCLUIR

        const botaoExcluir = document.createElement("button");

        botaoExcluir.textContent = "Excluir";

        botaoExcluir.addEventListener("click", () => {

            tarefas = tarefas.filter(item => item.id !== tarefa.id);

            salvarTarefas();

            mostrarTarefas();

        });

        item.appendChild(texto);
        item.appendChild(botaoExcluir);

        listaTarefas.appendChild(item);

    });

    // ATUALIZAR CONTADOR

    const pendentes = tarefas.filter(tarefa => !tarefa.concluida).length;

    contador.textContent = "Tarefas pendentes: " + pendentes;

}

// FUNÇÃO PARA FILTRAR AS TAREFAS

botoesFiltro.forEach(botao => {

    botao.addEventListener("click", () => {

        filtroAtual = botao.dataset.filtro;

        botoesFiltro.forEach(item => {
            item.classList.remove("ativo");
        });

        botao.classList.add("ativo");

        mostrarTarefas();

    });

});

// EVENTO DO BOTÃO ADICIONAR

botaoAdicionar.addEventListener("click", adicionarTarefa);

// ADICIONAR TAREFA PRESSIONANDO ENTER

entradaTarefa.addEventListener("keydown", evento => {

    if (evento.key === "Enter") {
        adicionarTarefa();
    }

});

// CARREGAR AS TAREFAS AO ABRIR O APLICATIVO

mostrarTarefas();
