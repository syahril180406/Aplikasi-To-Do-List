// Array untuk menyimpan data tugas
let todoList = [];

// Fungsi untuk menambah tugas baru
function addTodo(task) {
    todoList.push({ task: task, completed: false });
}

// Fungsi untuk memperbarui daftar tugas yang ditampilkan
function updateTodoList() {
    const listElement = document.getElementById('todo-list');
    listElement.innerHTML = ''; // Reset list tugas

    todoList.forEach((item, index) => {
        const li = document.createElement('li');
        li.className = item.completed ? 'completed' : '';
        li.innerHTML = `
            <span>${item.task}</span>
            <button class="remove" onclick="deleteTodo(${index})">Hapus</button>
            <button class="complete" onclick="toggleComplete(${index})">${item.completed ? 'Belum Selesai' : 'Selesai'}</button>
        `;
        listElement.appendChild(li);
    });
}

// Fungsi untuk menandai tugas sebagai selesai atau belum selesai
function toggleComplete(index) {
    todoList[index].completed = !todoList[index].completed;
    updateTodoList();
}

// Fungsi untuk menghapus tugas
function deleteTodo(index) {
    todoList.splice(index, 1);
    updateTodoList();
}

// Menangani form submit untuk menambah tugas baru
document.getElementById('todo-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const todoInput = document.getElementById('todo-input');
    if (todoInput.value.trim() !== "") {
        addTodo(todoInput.value.trim());
        todoInput.value = ''; // Reset input field
        updateTodoList();
    }
});