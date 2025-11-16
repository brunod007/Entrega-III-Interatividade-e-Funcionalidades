export const templates = {
  
  home: `
    <section>
      <h2>Página Inicial</h2>
      <p>Conteúdo carregado dinamicamente via SPA.</p>
    </section>
  `,
  
  sobre: `
    <section>
      <h2>Sobre Nós</h2>
      <p>Informações carregadas sem recarregar a página.</p>
    </section>
  `,
  
  contato: `
    <section>
      <h2>Contato</h2>

      <form id="form-contato">
        <label>Nome:</label>
        <input type="text" id="nome" required>

        <label>Email:</label>
        <input type="email" id="email" required>

        <button class="btn" type="submit">Enviar</button>
      </form>

      <div id="msg"></div>
    </section>
  `
};
