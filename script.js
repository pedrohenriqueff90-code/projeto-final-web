document.addEventListener('DOMContentLoaded', function () {

    // ===========================
    // SISTEMA DE ABAS
    // ===========================
    const navItems = document.querySelectorAll('.tab-item');
    const tabContents = document.querySelectorAll('.tab-content');

    navItems.forEach(item => {
        item.addEventListener('click', function () {

            // Remove 'active' de tudo
            navItems.forEach(nav => nav.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));

            // Ativa aba clicada
            this.classList.add('active');

            // Mostra conteúdo correspondente
            const targetTabId = this.getAttribute('data-tab');
            const targetContent = document.getElementById(targetTabId);

            if (targetContent) {
                targetContent.classList.add('active');

                // Renderiza tabela ao abrir a aba 5
                if (targetTabId === "abaTabelaDinamica") {
                    renderTabelaDinamica(dadosEstudantes);
                }
            }
        });
    });

    // Ativar primeiro item e conteúdo se nada estiver ativo
    if (!document.querySelector('.tab-item.active')) {
        navItems[0].classList.add('active');
    }
    if (!document.querySelector('.tab-content.active')) {
        tabContents[0].classList.add('active');
    }

    // ===========================
    // BOTÕES DE BUSCA / LIMPAR
    // ===========================
    const campoBusca = document.getElementById("search");
    const btnBuscar = document.getElementById("btnBuscar");
    const btnLimpar = document.getElementById("btnLimpar");

    if (btnBuscar) {
        btnBuscar.addEventListener("click", () => {
            const texto = campoBusca.value.toLowerCase();

            const filtrado = dadosEstudantes.filter(item =>
                item.nome.toLowerCase().includes(texto) ||
                item.cidade.toLowerCase().includes(texto) ||
                item.curso.toLowerCase().includes(texto)
            );

            renderTabelaDinamica(filtrado);
        });
    }

    if (btnLimpar) {
        btnLimpar.addEventListener("click", () => {
            campoBusca.value = "";
            renderTabelaDinamica(dadosEstudantes);
        });
    }

});

// ===========================
// TABELA DINÂMICA
// ===========================
const dadosEstudantes = [
    { nome: "Ana Souza", idade: 20, cidade: "São Paulo", curso: "Engenharia", nota: 8.5 },
    { nome: "Carlos Silva", idade: 22, cidade: "Rio de Janeiro", curso: "Direito", nota: 7.8 },
    { nome: "Mariana Lima", idade: 19, cidade: "Curitiba", curso: "Medicina", nota: 9.2 },
    { nome: "João Pedro", idade: 21, cidade: "Fortaleza", curso: "TI", nota: 8.0 },
    { nome: "Lucas Santos", idade: 23, cidade: "Bahia", curso: "Administração", nota: 7.0 }
];

function renderTabelaDinamica(lista) {
    const corpo = document.querySelector("#abaTabelaDinamica tbody");
    if (!corpo) return;

    corpo.innerHTML = "";

    lista.forEach(est => {
        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${est.nome}</td>
            <td>${est.idade}</td>
            <td>${est.cidade}</td>
            <td>${est.curso}</td>
            <td>${est.nota}</td>
        `;
        corpo.appendChild(row);
    });
}

