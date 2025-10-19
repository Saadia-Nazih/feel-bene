// Aspetta che tutta la pagina sia caricata prima di eseguire il codice
document.addEventListener('DOMContentLoaded', function() {

    // 1. "Peschiamo" gli elementi HTML che ci servono
    const taskInput = document.getElementById('task-input');
    const addTaskButton = document.getElementById('add-task-button');
    const taskList = document.getElementById('task-list');

    // =======================================================
    // FUNZIONE 1: Aggiunge un compito alla pagina
    // =======================================================
    function addTask(taskText) {
        const listItem = document.createElement('li');
        const textSpan = document.createElement('span');
        textSpan.textContent = taskText;

        const deleteIcon = document.createElement('span');
        deleteIcon.innerHTML = '<i class="fa-solid fa-trash"></i>';
        deleteIcon.className = 'delete-icon';

        deleteIcon.addEventListener('click', function() {
            listItem.remove();
            saveTasks(); // Ora può chiamare saveTasks perché è esterna
        });

        listItem.appendChild(textSpan);
        listItem.appendChild(deleteIcon);
        taskList.appendChild(listItem);
    }

    // =======================================================
    // FUNZIONE 2: Salva tutti i compiti
    // (Ora è fuori da addTask, al posto giusto!)
    // =======================================================
    function saveTasks() {
        const tasks = [];
        document.querySelectorAll('#task-list li').forEach(function(listItem) {
            tasks.push(listItem.querySelector('span').textContent);
        });
        localStorage.setItem('myTasks', JSON.stringify(tasks));
    }

    // =======================================================
    // FUNZIONE 3: Carica i compiti all'avvio
    // =======================================================
    function loadTasks() {
        const savedTasks = JSON.parse(localStorage.getItem('myTasks'));
        if (savedTasks) {
            savedTasks.forEach(function(taskText) {
                addTask(taskText);
            });
        }
    }

    // =======================================================
    // EVENTO PRINCIPALE: Click sul pulsante "Aggiungi"
    // =======================================================
    addTaskButton.addEventListener('click', function() {
        const taskText = taskInput.value.trim();
        if (taskText !== "") {
            addTask(taskText);
            saveTasks(); // Anche lui ora può usare saveTasks!
            taskInput.value = "";
        }
    });

    // --- ESECUZIONE INIZIALE ---
    loadTasks();
});