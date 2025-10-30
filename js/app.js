// Rotas simuladas
const routes = {
  '/inicio': renderInicio,
  '/projetos': renderProjetos,
  '/cadastro': renderCadastro
};

// Navegação SPA
function navigate(path) {
  window.history.pushState({}, '', path);
  const route = routes[path] || renderInicio;
  route();
}

// Intercepta cliques nos links de navegação
document.querySelectorAll('nav a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const path = new URL(e.target.href).pathname.replace('.html', '');
    navigate(path);
  });
});

// Inicialização da rota ao carregar ou voltar no histórico
window.addEventListener('popstate', () => {
  const path = window.location.pathname.replace('.html', '');
  const route = routes[path] || renderInicio;
  route();
});

document.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.replace('.html', '');
  const route = routes[path] || renderInicio;
  route();
});
// Template Engine Simples
function renderTemplate(html) {
  document.querySelector('main').innerHTML = html;
}
// Página Início
function renderInicio() {
  renderTemplate(`
    <section>
      <h2>Bem-vindo à ONG Esperança Viva</h2>
      <p>Conheça nossos projetos e cadastre-se para ajudar!</p>
    </section>
  `);
}

// Página Projetos
function renderProjetos() {
  renderTemplate(`
    <section>
      <h2>Projetos Ativos</h2>
      <ul>
        <li>Distribuição de alimentos</li>
        <li>Oficinas de capacitação</li>
        <li>Atendimento psicológico</li>
      </ul>
    </section>
  `);
}

// Página Cadastro
function renderCadastro() {
  const formHTML = document.getElementById('formCadastro').outerHTML;
  renderTemplate(formHTML);
  attachFormEvents(); // Reanexa eventos após renderização
}
// Validação de formulário e envio
function attachFormEvents() {
  const form = document.getElementById('formCadastro');
  if (!form) return;

  form.addEventListener('submit', e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    const errors = validateForm(data);

    if (errors.length) {
      alert('Corrija os seguintes campos:\n' + errors.join('\n'));
    } else {
      localStorage.setItem('cadastro', JSON.stringify(data));
      alert('Cadastro realizado com sucesso!');
      form.reset();
    }
  });
}

// Validação personalizada dos campos
function validateForm(data) {
  const errors = [];

  if (!/^[A-Za-zÀ-ú\s]{3,}$/.test(data.nome)) errors.push('Nome inválido');
  if (!/\S+@\S+\.\S+/.test(data.email)) errors.push('E-mail inválido');
  if (!/^\d{3}\.\d{3}\.\d{3}-\d{2}$/.test(data.cpf)) errors.push('CPF deve estar no formato 000.000.000-00');
  if (!/^\(\d{2}\)\s?\d{4,5}-\d{4}$/.test(data.telefone)) errors.push('Telefone deve estar no formato (99) 99999-9999');
  if (!data.dataNascimento) errors.push('Data de nascimento obrigatória');
  if (!data.cep.match(/^\d{5}-\d{3}$/)) errors.push('CEP deve estar no formato 00000-000');

  return errors;
}
