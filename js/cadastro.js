document.addEventListener('DOMContentLoaded', () => {
    const cadastroForm = document.getElementById('cadastro-form');
    const googleBtn = document.querySelector('.google-btn');

    cadastroForm.addEventListener('submit', (event) => {
        event.preventDefault(); // Impede o envio padrão do formulário

        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        const rememberMe = document.getElementById('remember-me').checked;

        console.log('Dados do Cadastro:');
        console.log('Nome de Usuário:', username);
        console.log('Senha:', password);
        console.log('Manter conectado:', rememberMe);

        alert('Cadastro efetuado com sucesso (apenas simulação)!');
        // Aqui você faria uma requisição real para o seu backend.
    });

    googleBtn.addEventListener('click', () => {
        alert('Redirecionando para cadastro com Google (apenas simulação)!');
        // Aqui você integraria a autenticação com Google.
    });
});