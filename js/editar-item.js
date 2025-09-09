document.addEventListener('DOMContentLoaded', () => {
    const urlParams = new URLSearchParams(window.location.search);
    const itemId = urlParams.get('id');

    if (itemId) {
        // SIMULAÇÃO: No mundo real, você faria uma chamada fetch para sua API:
        // fetch(`https://sua-api.com/items/${itemId}`)
        //   .then(response => response.json())
        //   .then(item => preencherFormulario(item));
        
        // Dados de exemplo para simulação
        const itemDeExemplo = {
            id: itemId,
            status: 'found',
            titulo: 'Item Exemplo Editável',
            descricao: 'Esta é a descrição do item que você pode editar.',
            localizacao: 'Rua Exemplo, 123 - Centro, Cidade-UF',
        };

        // Preenche o formulário com os dados do item
        document.getElementById('status').value = itemDeExemplo.status;
        document.getElementById('titulo').value = itemDeExemplo.titulo;
        document.getElementById('descricao').value = itemDeExemplo.descricao;
        document.getElementById('localizacao').value = itemDeExemplo.localizacao;

        // Adiciona um listener para o envio do formulário
        const form = document.getElementById('edit-item-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault(); // Impede o recarregamento da página

            const dadosAtualizados = {
                status: document.getElementById('status').value,
                titulo: document.getElementById('titulo').value,
                descricao: document.getElementById('descricao').value,
                localizacao: document.getElementById('localizacao').value,
            };

            // SIMULAÇÃO: No mundo real, você faria uma requisição PATCH para a API
            // fetch(`https://sua-api.com/items/${itemId}`, {
            //   method: 'PATCH',
            //   headers: {
            //     'Content-Type': 'application/json',
            //   },
            //   body: JSON.stringify(dadosAtualizados),
            // })
            // .then(response => response.json())
            // .then(data => {
            //   console.log('Sucesso na atualização:', data);
            //   alert('Item atualizado com sucesso!');
            //   window.location.href = 'index.html'; // Volta para a página principal
            // })
            // .catch((error) => {
            //   console.error('Erro:', error);
            //   alert('Erro ao atualizar o item.');
            // });

            // Mensagem de sucesso para a simulação
            console.log('Dados a serem enviados via PATCH:', dadosAtualizados);
            alert('Item atualizado com sucesso (Simulação).');
            window.location.href = 'index.html';
        });

    } else {
        console.error('ID do item não encontrado na URL.');
        alert('Erro: ID do item não fornecido. Redirecionando para a página inicial.');
        window.location.href = 'index.html';
    }
});