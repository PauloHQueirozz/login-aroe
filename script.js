const authForm = document.getElementById('authForm');
const emailInput = document.getElementById('email');
const senhaInput = document.getElementById('senha');
const togglePasswordBtn = document.getElementById('togglePassword');

const formTitle = document.getElementById('formTitle');
const formSubtitle = document.getElementById('formSubtitle');
const submitBtn = document.getElementById('submitBtn');
const toggleModeBtn = document.getElementById('toggleModeBtn');
const toggleText = document.getElementById('toggleText');
const forgotPassword = document.getElementById('forgotPassword');
const feedbackMessage = document.getElementById('feedbackMessage');

let isLoginMode = true;

// Mostrar / Esconder Senha
togglePasswordBtn.addEventListener('click', () => {
  const type = senhaInput.getAttribute('type') === 'password' ? 'text' : 'password';
  senhaInput.setAttribute('type', type);
  togglePasswordBtn.textContent = type === 'password' ? '👁️' : '🙈';
});

// Alternar entre Login e Cadastro
toggleModeBtn.addEventListener('click', () => {
  isLoginMode = !isLoginMode;
  feedbackMessage.textContent = '';
  emailInput.value = '';
  senhaInput.value = '';

  if (isLoginMode) {
    formTitle.textContent = 'Seja bem-vindo';
    formSubtitle.textContent = 'Faça o login na sua conta';
    submitBtn.textContent = 'Sign in';
    toggleText.textContent = "Didn't have an Account!?";
    toggleModeBtn.textContent = 'Sign-up';
    forgotPassword.style.display = 'block';
  } else {
    formTitle.textContent = 'Crie sua conta';
    formSubtitle.textContent = 'Registre-se para continuar';
    submitBtn.textContent = 'Sign up';
    toggleText.textContent = 'Already have an Account?';
    toggleModeBtn.textContent = 'Sign-in';
    forgotPassword.style.display = 'none';
  }
});

// Exibir feedback na tela
function showMessage(text, isSuccess) {
  feedbackMessage.textContent = text;
  feedbackMessage.className = 'message ' + (isSuccess ? 'success' : 'error');
  setTimeout(() => { feedbackMessage.textContent = ''; }, 3000);
}

// Sistema de autenticação simulado com localStorage
authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  
  const email = emailInput.value.trim();
  const senha = senhaInput.value.trim();

  if (isLoginMode) {
    const userData = localStorage.getItem(email);
    if (userData) {
      const user = JSON.parse(userData);
      if (user.senha === senha) {
        showMessage('Login realizado com sucesso! Redirecionando...', true);
      } else {
        showMessage('Senha incorreta!', false);
      }
    } else {
      showMessage('Email não encontrado. Cadastre-se primeiro!', false);
    }
  } else {
    if (localStorage.getItem(email)) {
      showMessage('Este email já está cadastrado!', false);
    } else {
      localStorage.setItem(email, JSON.stringify({ email, senha }));
      showMessage('Conta criada com sucesso! Mude para o Login.', true);
      
      setTimeout(() => {
        toggleModeBtn.click();
        emailInput.value = email; 
      }, 2000);
    }
  }
});