const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');
const progressBar = document.getElementById('progressBar');

function updateProgress() {
    const items = document.querySelectorAll('.task-item');
    const total = items.length;
    const completed = document.querySelectorAll('.task-item.completed').length;
    
    const percentage = total === 0 ? 0 : (completed / total) * 100;
    progressBar.style.width = percentage + "%";
}

function addTask() {
    const val = taskInput.value.trim();
    if (val === "") return;

    const div = document.createElement('div');
    div.className = 'task-item';
    div.innerHTML = `<span class="leaf-icon">🍃</span><span>${val}</span>`;
    
    div.onclick = () => {
        div.classList.toggle('completed');
        updateProgress();
    };

    taskList.appendChild(div);
    taskInput.value = "";
    updateProgress();
}

// The Reset Logic
function finishDay() {
    // Clear all tasks
    taskList.innerHTML = "";
    // Reset progress bar
    updateProgress();
}

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});