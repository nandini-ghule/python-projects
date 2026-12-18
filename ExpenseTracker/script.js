const form = document.querySelector("#expense-form");
const nameInput = document.querySelector("#name");
const amountInput = document.querySelector("#amount");
const list = document.querySelector("#expenses");
const totalDisplay = document.querySelector("#total");
const clearButton = document.querySelector("#clear");

let expenses = JSON.parse(localStorage.getItem("pocket-expenses") || "[]");

function save() {
  localStorage.setItem("pocket-expenses", JSON.stringify(expenses));
}

function render() {
  list.replaceChildren();

  const total = expenses.reduce((sum, item) => sum + item.amount, 0);
  totalDisplay.textContent = `$${total.toFixed(2)}`;

  expenses.forEach((item, index) => {
    const row = document.createElement("li");
    const label = document.createElement("span");
    const price = document.createElement("strong");
    const remove = document.createElement("button");

    label.textContent = item.name;
    price.textContent = `$${item.amount.toFixed(2)}`;
    remove.textContent = "Remove";
    remove.setAttribute("aria-label", `Remove ${item.name}`);
    remove.addEventListener("click", () => {
      expenses.splice(index, 1);
      save();
      render();
    });

    row.append(label, price, remove);
    list.append(row);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  expenses.push({
    name: nameInput.value.trim(),
    amount: Number(amountInput.value),
  });
  form.reset();
  save();
  render();
});

clearButton.addEventListener("click", () => {
  expenses = [];
  save();
  render();
});

render();