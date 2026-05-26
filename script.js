const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const modal = document.getElementById("taskModal");
const modalText = document.getElementById("modalText");
const closeModal = document.getElementById("closeModal");

const editModal = document.getElementById("editModal");
const editInput = document.getElementById("editInput");
const saveEdit = document.getElementById("saveEdit");
const cancelEdit = document.getElementById("cancelEdit");

let tasks = [];
let editIndex = null;

const symbols = ["🌸", "💖", "🌷", "✨", "🌼", "💗", "🩷"];

// ADD
addBtn.addEventListener("click", () => {
  const value = taskInput.value.trim();
  if (!value) return;

  const symbol = symbols[Math.floor(Math.random() * symbols.length)];
  tasks.push(symbol + " " + value);

  taskInput.value = "";
  renderTasks();
});

// RENDER
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task, index) => {
    const div = document.createElement("div");

    div.className =
      "flex justify-between items-center bg-white/80 p-4 rounded-2xl shadow border border-pink-100";

    div.innerHTML = `
      <p class="max-w-[70%] truncate cursor-pointer text-gray-700 hover:text-pink-600">
        ${task}
      </p>

      <div class="flex gap-2">

        <button class="edit tooltip cursor-pointer bg-pink-400 hover:bg-pink-500 text-white px-3 py-1 rounded-xl text-sm"
          data-tip="Edit Task">
          ✏️
        </button>

        <button class="delete tooltip cursor-pointer bg-pink-300 hover:bg-pink-400 text-white px-3 py-1 rounded-xl text-sm"
          data-tip="Delete Task">
          🗑
        </button>

      </div>
    `;

    // VIEW
    div.querySelector("p").addEventListener("click", () => {
      modalText.textContent = task;
      modal.classList.remove("hidden");
      modal.classList.add("flex");
    });

    // CLOSE VIEW
    closeModal.onclick = () => {
      modal.classList.add("hidden");
      modal.classList.remove("flex");
    };

    // DELETE
    div.querySelector(".delete").addEventListener("click", () => {
      tasks.splice(index, 1);
      renderTasks();
    });

    // EDIT
    div.querySelector(".edit").addEventListener("click", () => {
      editIndex = index;
      editInput.value = task;

      editModal.classList.remove("hidden");
      editModal.classList.add("flex");
    });

    taskList.appendChild(div);
  });
}

// SAVE
saveEdit.addEventListener("click", () => {
  const value = editInput.value.trim();
  if (!value) return;

  tasks[editIndex] = value;

  editModal.classList.add("hidden");
  editModal.classList.remove("flex");

  renderTasks();
});

// CANCEL
cancelEdit.addEventListener("click", () => {
  editModal.classList.add("hidden");
  editModal.classList.remove("flex");
});