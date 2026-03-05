// Seleciona o formulário de contato pelo ID
const formContato = document.getElementById('formContato');

// Adiciona um "ouvinte" para interceptar o momento em que o usuário clica em enviar
formContato.addEventListener('submit', function(event) {
    // Previne o comportamento padrão do formulário (que seria recarregar a página)
    event.preventDefault();

    // Captura os valores digitados nos campos, removendo espaços em branco nas pontas
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validação 1: Verifica se todos os campos estão preenchidos
    // (Mesmo com o 'required' no HTML, é boa prática garantir via JavaScript)
    if (nome === '' || email === '' || mensagem === '') {
        alert('Por favor, preencha todos os campos do formulário.');
        return; // Interrompe a execução do script aqui
    }

    // Validação 2: Verifica se o e-mail tem um formato válido usando Regex
    // Exigência da atividade: validar formato usuario@dominio.com
    const formatoEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formatoEmail.test(email)) {
        alert('Por favor, insira um endereço de e-mail válido (exemplo: usuario@dominio.com).');
        return; // Interrompe a execução do script aqui
    }

    // Simulação de envio
    // Se o código chegou até aqui, é porque passou em todas as validações
    alert('Mensagem enviada com sucesso!');
    
    // Limpa todos os campos do formulário após o "envio"
    formContato.reset();
});