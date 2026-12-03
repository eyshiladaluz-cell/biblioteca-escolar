const formRedefinir =
  document.getElementById('form-redefinir');

const mensagemRedefinir =
  document.getElementById('mensagem-redefinir');

formRedefinir.style.display = 'none';

let linkValido = false;

mensagemRedefinir.textContent =
  'Aguardando validação do link de recuperação...';

db.auth.onAuthStateChange((evento) => {
  if (evento === 'PASSWORD_RECOVERY') {
    linkValido = true;

    formRedefinir.style.display = 'block';

    mensagemRedefinir.textContent =
      'Agora você pode criar uma nova senha.';
  }
});

formRedefinir.addEventListener('submit', async evento => {
  evento.preventDefault();

  if (!linkValido) {
    mensagemRedefinir.textContent =
      'Abra o link de recuperação enviado ao seu e-mail.';
    return;
  }

  const senha =
    document.getElementById('nova-senha').value;

  const confirmar =
    document.getElementById('confirmar-senha').value;

  if (senha !== confirmar) {
    mensagemRedefinir.textContent =
      'As senhas não são iguais.';
    return;
  }

  const { error } = await db.auth.updateUser({
    password: senha
  });

  if (error) {
    mensagemRedefinir.textContent =
      'Não foi possível alterar a senha. Tente novamente.';
    return;
  }

  mensagemRedefinir.textContent =
    'Senha alterada com sucesso! Volte ao login.';

  formRedefinir.reset();
  formRedefinir.style.display = 'none';

  await db.auth.signOut();
});