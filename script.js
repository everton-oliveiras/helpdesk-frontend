// 1. Achamos o botão e a caixa vazia
const botao = document.getElementById('btn-carregar');
const area = document.getElementById('area-chamados');
const titulo = document.getElementById('input-titulo');
const prioridade = document.getElementById('input-prioridade');
const botaoSalvar = document.getElementById('btn-salvar');

botaoSalvar.addEventListener('click', async () => {
    const tituloTexto = titulo.value;
    const prioridadeProblema = prioridade.value;

    // 1. Configuramos o "pacote" que vamos enviar
    const resposta = await fetch('http://localhost:3000/chamados', {
        method: 'POST', // Avisamos que é uma criação
        headers: {
            'Content-Type': 'application/json' // Avisamos que estamos enviando um JSON
        },
        // Transformamos nossas variáveis em um texto JSON para o servidor entender
        body: JSON.stringify({
            titulo: tituloTexto,
            prioridade: Number(prioridadeProblema) // O backend espera um número!
        })
    });

    // 2. Se o servidor responder que deu certo (status 201 ou 200)
    if (resposta.ok) {
        alert("Chamado salvo com sucesso!");
        // Limpamos os campos para o usuário abrir outro
        titulo.value = "";
        prioridade.value = "";
        // DICA: Chame a função de carregar para atualizar a lista na tela automaticamente!
        botao.click();
    } else {
        alert("Erro ao salvar chamado.");
    }
});

botao.addEventListener('click', async () => {

    area.innerHTML = "<p>Buscando no backend...</p>";

    // 2. Buscamos os dados
    const resposta = await fetch('http://localhost:3000/chamados');
    const chamados = await resposta.json();

    // 3. Limpamos a mensagem de "Buscando..." para dar espaço aos dados
    area.innerHTML = "";

    // 4. Verificamos se a lista veio vazia
    if (chamados.length === 0) {
        area.innerHTML = "<p>Nenhum chamado encontrado no banco de dados.</p>";
        return; // Para a execução aqui
    }

    // 5. O LAÇO (Loop): Para cada chamado na nossa lista...
    chamados.forEach(chamado => {

        // Vamos definir qual "estilo" aplicar dependendo do status
        const classeStatus = chamado.resolvido ? 'resolvido' : 'aberto';
        const textoStatus = chamado.resolvido ? '✅ Resolvido' : '⚠️ Aberto';

        // Desenhamos o bloquinho HTML dele usando crase (`) para permitir colocar variáveis dentro
        const bloquinhoHtml = `
            <div class="chamado ${classeStatus}">
                <h3>#${chamado.id} - ${chamado.titulo}</h3>
                <p><strong>Prioridade:</strong> ${chamado.prioridade}</p>
                <p><strong>Status:</strong> ${textoStatus}</p>
                <button onclick="resolverChamado(${chamado.id})">✅ Resolver</button>
                <button onclick="deletarChamado(${chamado.id})" style="color: red; margin-left: 10px;">🗑️ Apagar</button>
            </div>
        `;

        // Colamos esse bloquinho dentro da nossa área principal na tela
        area.innerHTML += bloquinhoHtml;
    });
});

async function resolverChamado(id) {
    const resposta = await fetch(`http://localhost:3000/chamados/${id}/resolver`, {
        method: 'PUT'
    });

    if (resposta.ok) {
        alert("Chamado atualizado!");
        botao.click();
    }
}

async function deletarChamado(id) {
    const resposta = await fetch(`http://localhost:3000/chamados/${id}`, {
        method: 'DELETE'
    });

    if (resposta.ok) {
        alert("Chamado Removido!");
        botao.click();
    }
}