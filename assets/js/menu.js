// Menu de celular em tela cheia (componente Menu do Ponto).
// O botão tem aria-expanded e aria-controls; ao abrir, o foco vai ao primeiro link e fica no menu;
// Esc ou fechar devolve o foco ao botão; a página de trás fica inerte e não rola.
document.addEventListener("DOMContentLoaded", function () {
  var button = document.querySelector(".navbar__menu-btn");
  var menu = document.getElementById("menu");
  if (!button || !menu) return;
  var behind = document.querySelectorAll("body > main, body > footer, .skip-link, .navbar .marca");

  function focusables() {
    return Array.prototype.slice.call(menu.querySelectorAll("a[href], button")).concat([button]);
  }
  function setOpen(open) {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    button.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    document.body.classList.toggle("menu-open", open);
    behind.forEach(function (el) { el.inert = open; });
    if (open) {
      var first = menu.querySelector("a[href]");
      if (first) first.focus();
    }
  }
  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });
  document.addEventListener("keydown", function (event) {
    if (menu.hidden) return;
    if (event.key === "Escape") {
      setOpen(false);
      button.focus();
    } else if (event.key === "Tab") {
      var items = focusables();
      var index = items.indexOf(document.activeElement);
      var next = event.shiftKey ? index - 1 : index + 1;
      if (next < 0) next = items.length - 1;
      if (next >= items.length) next = 0;
      items[next].focus();
      event.preventDefault();
    }
  });
  menu.addEventListener("click", function (event) {
    if (event.target.closest("a")) setOpen(false);
  });
  window.matchMedia("(min-width: 768px)").addEventListener("change", function (mq) {
    if (mq.matches && !menu.hidden) setOpen(false);
  });
});
