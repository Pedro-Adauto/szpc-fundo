document.addEventListener("DOMContentLoaded", function () {
    const formulario = document.querySelector(".form-group");
    const descricaoInput = document.getElementById("description")
    formulario.addEventListener("submit", async function (evento) {
        // evita o recarregamento dá pagina 
        evento.preventDefault();

        // Obtem o vlaor q é digitado 
        const descricao = descricaoInput.value.trim();

        if (!descricao) {
            return;
        }

        // Exibir indicador de carregamento no botão
        mostrarCarregamento(true);

        // Fazer requisição HTTP

        try{
            const resposta = await fetch("https://pedros.app.n8n.cloud/webhook-test/fundo-magico", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({ descricao })
            });
        } catch(error) {
            console.error("Erro ao enviar a requisição:", error);

        } finally {
            mostrarCarregamento(false);
        }
    });

    function mostrarCarregamento(estaCarregando) {
        const botaoEnviar = document.queryElementById('generate-btn');
        if (estaCarregando) {
            botaoEnviar.textContent = "Carregando Background... ";
        }
        else {
            botaoEnviar.textContent = "Gerar Background Mágico"
        }


    }

});

