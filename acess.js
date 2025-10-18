// script.js

// === 1. Lógica da Navegação Mobile (Hamburger) ===
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Função para abrir/fechar o menu
function toggleMenu() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
}

// Evento de clique no ícone do hamburger
hamburger.addEventListener('click', toggleMenu);

// Evento para fechar o menu ao clicar em um link (navegação)
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        // Verifica se o menu está aberto e o fecha
        if (navMenu.classList.contains('active')) {
            toggleMenu();
        }
    });
});


// === 2. Lógica do Formulário de Cadastro ===
const form = document.getElementById('cadastroForm');
const mensagemDiv = document.getElementById('mensagem');

// Função utilitária para exibir mensagens
function mostrarMensagem(texto, tipo) {
    mensagemDiv.textContent = texto;
    // Remove classes anteriores e adiciona a nova
    mensagemDiv.className = 'message'; // Reset
    mensagemDiv.classList.add(tipo);
    mensagemDiv.style.display = 'block';

    // Oculta a mensagem de sucesso automaticamente após um tempo
    if (tipo === 'success') {
        setTimeout(() => {
            mensagemDiv.style.display = 'none';
        }, 5000);
    }
}

// Função de validação de e-mail simples
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Evento principal de submissão do formulário
form.addEventListener('submit', function(e) {
    e.preventDefault(); // Impede o envio padrão

    // Coleta dos dados
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const interesse = document.getElementById('interesse').value;

    // --- Validação ---

    if (!nome || !email || !interesse) {
        mostrarMensagem('Erro: Por favor, preencha todos os campos obrigatórios!', 'error');
        return;
    }

    if (!validarEmail(email)) {
        mostrarMensagem('Erro: O e-mail inserido não é válido.', 'error');
        return;
    }

    // Mostrar status de processamento
    mostrarMensagem('Processando seu cadastro...', 'success');

    // --- Simulação de Envio (2 segundos de atraso) ---
    setTimeout(() => {
        
        // Objeto de dados para salvar
        const dadosCadastro = {
            nome: nome,
            email: email,
            telefone: telefone,
            interesse: interesse,
            data: new Date().toLocaleString('pt-BR')
        };
        
        // Simulação de armazenamento local (LocalStorage)
        let cadastros = JSON.parse(localStorage.getItem('cadastros_ods')) || [];
        cadastros.push(dadosCadastro);
        localStorage.setItem('cadastros_ods', JSON.stringify(cadastros));
        
        // Log para console (ajuda na depuração)
        console.log('Novo Cadastro:', dadosCadastro);
        
        // Mostrar sucesso e limpar o formulário
        mostrarMensagem(`Obrigado(a), ${nome}! Seu interesse foi registrado com sucesso.`, 'success');
        form.reset();
        
    }, 2000);
});

// === 3. Efeito Simples de Digitação no Título (Para um toque amigável) ===
window.addEventListener('load', () => {
    const titulo = document.querySelector('.hero-content h1');
    if (titulo) {
        const textoOriginal = titulo.textContent;
        titulo.textContent = ''; // Limpa para começar a digitar
        let i = 0;
        
        function digitar() {
            if (i < textoOriginal.length) {
                titulo.textContent += textoOriginal.charAt(i);
                i++;
                setTimeout(digitar, 60); // Velocidade de 60ms
            }
        }
        
        setTimeout(digitar, 500); // Começa a digitar após 0.5s
    }
});

// === 4. Máscara Simples para Telefone (Melhora a UX) ===
document.getElementById('telefone').addEventListener('input', function(e) {
    let value = e.target.value.replace(/\D/g, ''); // Remove tudo que não é dígito
    
    // Aplica a máscara (XX) XXXXX-XXXX
    if (value.length > 0) {
        value = value.replace(/^(\d{2})/, '($1) ');
    }
    if (value.length > 10) {
        value = value.replace(/(\d{4})(\d{1,4})$/, '$1-$2');
    }

    e.target.value = value;
});