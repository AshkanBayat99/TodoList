import "./style.css";
const taskInputEl = document.getElementById("task-input");
const addTaskEl = document.getElementById("add-task");
const taskListEL = document.getElementById("task-list");
const itemLeftEL = document.getElementById("item-left");
const clearCompletedEL = document.getElementById("clear-completed");

const task = [];

addTaskEl.addEventListener("click", () => {
  const taskValue = taskInputEl.value;

  if (taskInputEl.value === "" || taskInputEl.value === " ") {
    return;
  }

  task.push(taskValue);

  taskListEL.innerHTML = "";

  for (let i = 0; i < task.length; i++) {
    taskListEL.innerHTML += `

     
     <li class="p-3 text-[#868e96]">
     <input type="checkbox"/>
     <span>${task[i]}</span>
     
     </li>

    `;
  }
  taskInputEl.value = "";

  itemLeftEL.innerText = `
      ${task.length} items left
  `;
});

clearCompletedEL.addEventListener("click", () => {
  task.length = 0;

  taskListEL.innerHTML = "";
});
