export function validarFormulario() {
  const form = document.getElementById("form-contato");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const nome = document.getElementById("nome");
    const email = document.getElementById("email");
    const msg = document.getElementById("msg");

    let erros = [];

    if (nome.value.trim().length < 3) {
      erros.push("O nome deve ter pelo menos 3 caracteres.");
    }

    if (!email.value.includes("@") || !email.value.includes(".")) {
      erros.push("O e-mail informado é inválido.");
    }

    if (erros.length > 0) {
      msg.innerHTML = `
        <div class="alert error">
          <strong>Erro!</strong><br>
          ${erros.join("<br>")}
        </div>
      `;
      return;
    }

    msg.innerHTML = `
      <div class="alert success">
        Formulário enviado com sucesso!
      </div>
    `;

    form.reset();
  });
}
