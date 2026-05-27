let task_input = document.querySelector("#task_text_input");
let add_button = document.querySelector("#task_add_button");
let history_delete_button = document.querySelector("#hist_del_btn");
let task_list = document.querySelector(".task_list");
let history_list = document.querySelector(".history_list");
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let history = JSON.parse(localStorage.getItem("history")) || [];

tasks.forEach((element) => {
  createTasks(element);
});

history.forEach((element) => {
  createHistoryTasks(element);
});

task_input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addTask();
  }
});

add_button.addEventListener("click", () => {
  addTask();
});

function addTask() {
  if (task_input.value.trim() === "") {
    console.log("error");
    return;
  }
  tasks.push(task_input.value.trim());
  localStorage.setItem("tasks", JSON.stringify(tasks));

  createTasks(task_input.value.trim());
}

function createTasks(taskText) {
  let li = document.createElement("li");
  let span = document.createElement("span");
  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  span.innerText = taskText;
  li.append(span, checkbox);
  task_list.prepend(li);
  task_input.value = "";

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      li.classList.add("completed");
      setTimeout(() => {
        task_list.removeChild(li);
        tasks = tasks.filter((task) => {
          return task !== taskText;
        });
        localStorage.setItem("tasks", JSON.stringify(tasks));
        history.push(taskText);
        createHistoryTasks(taskText);
        localStorage.setItem("history", JSON.stringify(history));
        //   checkbox.checked = false;
        //   li.classList.remove("completed");
        // this commented is unnecessary as the elements are gone from page
      }, 500);
    }
  });
}

function createHistoryTasks(historyTask) {
  let li = document.createElement("li");
  let span = document.createElement("span");
  span.innerText = historyTask;
  li.appendChild(span);
  history_list.prepend(li);

}
history_delete_button.addEventListener("click", () => {
    history_list.innerHTML = ""
  localStorage.removeItem("history")
});

// localStorage.clear()
