/* ==========================================================================
   CONFIGURAÇÃO DO SUPABASE
   Substitua as constantes abaixo pelas credenciais encontradas em:
   Project Settings -> API no painel do seu projeto Supabase.
   ========================================================================== */
const SUPABASE_URL = "https://zgvbigthlbmxpzecbecd.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_ThYfFtt9AHe_iOjC1aH9jQ_RMND9mrL";

// Inicializa o cliente do Supabase globalmente
const supabase = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

/* ==========================================================================
   CONTROLE DE INTERFACE E EVENTOS
   ========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("formulario-login");

    if (form) {
        form.addEventListener("submit", handleLogin);
    }
});

/**
 * Gerencia o envio do formulário e a comunicação com a API do Supabase
 * @param {Event} event 
 */
async function handleLogin(event) {
    event.preventDefault(); // Impede o comportamento padrão de recarregar a página

    // Captura os dados digitados nos campos de input
    const email = document.getElementById("email").value.trim();
    const senha = document.getElementById("senha").value;
    const botaoSubmit = event.target.querySelector(".botao-acesso");

    // Feedback visual simples de carregamento
    alterarEstadoBotao(botaoSubmit, true);

    try {
        // Executa a tentativa de login usando o método nativo do Supabase Auth
        const { data, error } = await supabase.auth.signInWithPassword({
            email: email,
            password: senha,
        });

        // Se a API retornar um erro (como senha errada ou usuário inexistente)
        if (error) {
            throw error;
        }

        // Sucesso total: Redireciona o funcionário para a tela principal desejada
        if (data.user) {
            window.location.href = "main.html";
        }

    } catch (error) {
        // Tratamento de erros amigável para o usuário corporativo
        console.error("Erro na autenticação:", error.message);
        tratarErroLogin(error);
    } finally {
        // Restaura o botão ao estado normal após terminar o processo
        alterarEstadoBotao(botaoSubmit, false);
    }
}

/* ==========================================================================
   FUNÇÕES AUXILIARES (Facilitam refatorações futuras)
   ========================================================================== */

/**
 * Controla o texto e a usabilidade do botão durante o carregamento
 */
function alterarEstadoBotao(botao, carregando) {
    if (carregando) {
        botao.disabled = true;
        botao.innerText = "Verificando credenciais...";
        botao.style.opacity = "0.7";
    } else {
        botao.disabled = false;
        botao.innerText = "Entrar no Sistema";
        botao.style.opacity = "1";
    }
}

/**
 * Centraliza as mensagens de erro exibidas na tela
 */
function tratarErroLogin(error) {
    // Você pode substituir esse alert padrão por um elemento HTML de mensagem de erro customizado no futuro
    if (error.message.includes("Invalid login credentials")) {
        alert("Acesso Negado: E-mail institucional ou senha incorretos.");
    } else {
        alert("Não foi possível conectar ao sistema: " + error.message);
    }
}