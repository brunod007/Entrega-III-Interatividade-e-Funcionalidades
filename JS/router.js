import { templates } from "./templates.js";

export function router(path) {
  const app = document.getElementById("app");

  const routes = {
    "/": templates.home,
    "/sobre": templates.sobre,
    "/contato": templates.contato
  };

  app.innerHTML = routes[path] || "<h2>Página não encontrada!</h2>";
}
