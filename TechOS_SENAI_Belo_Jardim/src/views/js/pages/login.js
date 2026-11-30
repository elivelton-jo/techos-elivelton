import('../services/api.js').then(({ getToken, saveToken }) => {
  if (getToken()) location.replace('/dashboard.html');
  const form = document.getElementById('login-form'); const message = document.getElementById('login-message');
  form.addEventListener('submit', async (event) => {
    event.preventDefault(); message.textContent = 'Validando acesso...'; message.className = 'form-message';
    const button = form.querySelector('button'); button.disabled = true;
    try {
      const response = await fetch('/api/auth/login', { method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ email:form.email.value, senha:form.senha.value }) });
      const data = await response.json(); if (!response.ok) throw new Error(data.mensagem || 'Não foi possível entrar.');
      saveToken(data.dados.token); localStorage.setItem('techos_user', JSON.stringify(data.dados.usuario)); location.replace('/dashboard.html');
    } catch (error) { message.textContent = error.message; } finally { button.disabled = false; }
  });
});
