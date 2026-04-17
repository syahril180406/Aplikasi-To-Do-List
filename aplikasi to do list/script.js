let tasks = [];

document.getElementById('form').addEventListener('submit', function(e) {
    e.preventDefault();
    const taskInput = document.getElementById('task').value;

    tasks.push({ task: taskInput, completed: false });

    let table = document.getElementById('task-table').getElementsByTagName('tbody')[0];
    let row = table.insertRow();
    row.insertCell(0).innerText = taskInput;
    row.insertCell(1).innerHTML = '<button class="delete">Hapus</button>';
});