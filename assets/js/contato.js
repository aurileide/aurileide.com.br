// Formulário de contato: confere os campos (Error summary e mensagens abaixo do campo, como no Ponto)
// e abre o programa de e-mail da pessoa com a mensagem pronta. O site não guarda nem envia os dados.
document.addEventListener("DOMContentLoaded", function () {
  var form = document.getElementById("form-contato");
  if (!form) return;
  var summary = document.getElementById("resumo-erros");
  var textarea = document.getElementById("mensagem");
  var counter = document.getElementById("mensagem-contador");
  var LIMIT = 1000;

  function formatNumber(n) { return n.toLocaleString("pt-BR"); }
  function updateCounter() {
    var left = LIMIT - textarea.value.length;
    counter.textContent = left >= 0
      ? "Você tem " + formatNumber(left) + (left === 1 ? " caractere restante" : " caracteres restantes")
      : "Você tem " + formatNumber(-left) + (left === -1 ? " caractere a mais" : " caracteres a mais");
  }
  textarea.addEventListener("input", updateCounter);

  var rules = [
    { id: "nome", message: function (el) { return el.value.trim() ? "" : "Digite seu nome"; } },
    { id: "email", message: function (el) {
        if (!el.value.trim()) return "Digite seu e-mail";
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(el.value.trim()) ? "" : "Digite um e-mail no formato nome@exemplo.com";
      } },
    { id: "mensagem", message: function (el) {
        if (!el.value.trim()) return "Escreva sua mensagem";
        return el.value.length > LIMIT ? "A mensagem precisa ter até 1.000 caracteres" : "";
      } }
  ];

  function setError(el, message) {
    var field = el.closest(".field");
    var help = document.getElementById(el.id + "-ajuda");
    var error = document.getElementById(el.id + "-erro");
    if (message) {
      field.classList.add("field--error");
      el.setAttribute("aria-invalid", "true");
      if (!error) {
        error = document.createElement("p");
        error.className = "field__error";
        error.id = el.id + "-erro";
        help.parentNode.insertBefore(error, help);
      }
      error.textContent = message;
      help.hidden = true;
      el.setAttribute("aria-describedby", [error.id, el.id === "mensagem" ? "mensagem-contador" : ""].join(" ").trim());
    } else {
      field.classList.remove("field--error");
      el.removeAttribute("aria-invalid");
      if (error) error.remove();
      help.hidden = false;
      el.setAttribute("aria-describedby", [help.id, el.id === "mensagem" ? "mensagem-contador" : ""].join(" ").trim());
    }
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var errors = [];
    rules.forEach(function (rule) {
      var el = document.getElementById(rule.id);
      var message = rule.message(el);
      setError(el, message);
      if (message) errors.push({ id: rule.id, message: message });
    });
    var list = summary.querySelector("ul");
    list.innerHTML = "";
    if (errors.length) {
      errors.forEach(function (e) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + e.id;
        a.textContent = e.message;
        li.appendChild(a);
        list.appendChild(li);
      });
      summary.hidden = false;
      summary.focus();
      return;
    }
    summary.hidden = true;
    var nome = document.getElementById("nome").value.trim();
    var email = document.getElementById("email").value.trim();
    var body = textarea.value.trim() + "\n\n" + nome + "\n" + email;
    window.location.href = "mailto:aurileide@gmail.com?subject=" +
      encodeURIComponent("Contato pelo site: " + nome) + "&body=" + encodeURIComponent(body);
  });
});
