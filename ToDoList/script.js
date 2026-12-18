const form = document.querySelector("#task-form");
const input = document.querySelector("#task-input");
const list = document.querySelector("#task-list");
const clearButton = document.querySelector("#clear-button");

let tasks = JSON.parse(localStorage.getItem("little-list") || "[]");

function save() {
  localStorage.setItem("little-list", JSON.stringify(tasks));
}

function render() {
  list.replaceChildren();

  tasks.forEach((task, index) => {
    const row = document.createElement("li");
    if (task.done) row.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.text} complete`);
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const remove = document.createElement("button");
    remove.textContent = "Remove";
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      save();
      render();
    });

    row.append(checkbox, text, remove);
    list.append(row);
  });
}

form.addEventListener("submit", event => {
  event.preventDefault();
  tasks.push({ text: input.value.trim(), done: false });
  input.value = "";
  save();
  render();
});

clearButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  save();
  render();
});

render();