const menuForm = document.getElementById("menuForm");
const selectionMessage = document.getElementById("selectionMessage");

const menuNames = {
  essencial: "Experiência Essencial",
  atelier: "Experiência Atelier",
  degustacao: "Degustação Noir"
};

menuForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = new FormData(menuForm).get("menu");
  selectionMessage.textContent =
    `${menuNames[selected]} selecionada. O próximo passo seria conectar esta escolha ao sistema real de reservas.`;
});

const reservationForm = document.getElementById("reservationForm");
const formMessage = document.getElementById("formMessage");

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const people = document.getElementById("people").value;

  if (!name || !date || !time || !people) {
    formMessage.textContent = "Preencha todos os campos para continuar.";
    return;
  }

  formMessage.textContent =
    `Obrigada, ${name}! Sua solicitação para ${people}, às ${time}, foi registrada como demonstração.`;
});
