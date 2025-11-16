import { router } from "./router.js";
import { validarFormulario } from "./validate.js";

window.navigate = function(path) {
  window.location.hash = path;
  router(path);
  validarFormulario();
};

// Rota inicial
window.addEventListener("load", () => {
  const path = window.location.hash.replace("#", "") || "/";
  router(path);
  validarFormulario();
});

// Rota quando o hash muda (SPA)
window.addEventListener("hashchange", () => {
  const path = window.location.hash.replace("#", "") || "/";
  router(path);
  validarFormulario();
});
