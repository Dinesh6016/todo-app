let todoList = [];
let editIndex = -1;

function addTodo() {
  let task = document.querySelector("#todo-input").value;
  let date = document.querySelector("#todo-date").value;
  let time = document.querySelector("#todo-time").value;

  if (!task || !date || !time) {
    document.getElementById("popup").style.display = "flex";
    return;
  }

  if (editIndex === -1) {
    todoList.push({ task, date, time });
  } else {
    todoList[editIndex] = { task, date, time };
    editIndex = -1;
  }

  document.querySelector("#todo-input").value = "";
  document.querySelector("#todo-date").value = "";
  document.querySelector("#todo-time").value = "";

  displayItems();
}

function displayItems() {
  let container = document.querySelector(".todo-container");
  let search = document.querySelector("#search-input").value.toLowerCase();
  container.innerHTML = "";

  for (let i = 0; i < todoList.length; i++) {
    todoList.sort((a, b) => {
      let dateTimeA = new Date(a.date + " " + a.time);
      let dateTimeB = new Date(b.date + " " + b.time);
      return dateTimeA - dateTimeB;
    });
    let { task, date, time } = todoList[i];

    if (!task.toLowerCase().includes(search)) continue;

    container.innerHTML += `
      <div class="todo-item">
        <div class="task-info">
          <h4>${date}</h4>
          <p>${task} at <b>${time}</b></p>
        </div>
        <div class="btn-group">
          <button class="edit-btn" onclick="startEdit(${i})">Edit</button>
          <button class="delete-btn" onclick="todoList.splice(${i},1); displayItems()">Delete</button>
        </div>
      </div>
    `;
  }
}

function startEdit(index) {
  let item = todoList[index];

  document.querySelector("#todo-input").value = item.task;
  document.querySelector("#todo-date").value = item.date;
  document.querySelector("#todo-time").value = item.time;

  editIndex = index;
}

function closePopup() {
  document.getElementById("popup").style.display = "none";
}