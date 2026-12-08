
// ===================================
// LEVEMENTE - TELA DE LOGIN
// ===================================

const formulario = document.getElementById("formLogin");

const usuario = document.getElementById("usuario");
const email = document.getElementById("email");
const senha = document.getElementById("senha");

const mostrarSenha = document.getElementById("mostrarSenha");

// MOSTRAR E ESCONDER SENHA

mostrarSenha.addEventListener("click", function () {

    if (senha.type === "password") {
        senha.type = "text";
        mostrarSenha.textContent = "🙈";
    } else {
        senha.type = "password";
        mostrarSenha.textContent = "👁️";
    }

});

// VALIDAR E ENTRAR NO DASHBOARD

formulario.addEventListener("submit", function (evento) {

    evento.preventDefault();

    const nome = usuario.value.trim();
    const emailDigitado = email.value.trim();
    const senhaDigitada = senha.value;

    // Verificar campos

    if (!nome || !emailDigitado || !senhaDigitada) {
        alert("Por favor, preencha todos os campos!");
        return;
    }

    // Verificar tamanho da senha

    if (senhaDigitada.length < 6) {
        alert("Sua senha precisa ter pelo menos 6 caracteres!");
        return;
    }

    // Preparar navegação para o Dashboard

    alert("Bem-vindo(a) ao Levemente! 💜");

    window.location.href = "dashboard.html";

});

// CADASTRO

const cadastrar = document.getElementById("cadastrar");

cadastrar.addEventListener("click", function (evento) {

    evento.preventDefault();

    alert("A página de cadastro estará disponível em breve! 💜");

});


