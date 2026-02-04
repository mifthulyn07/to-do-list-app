document.addEventListener('DOMContentLoaded', () => {
    const todoInput = document.getElementById('todo-input');
    const dateInput = document.getElementById('date-input');
    const addBtn = document.getElementById('add-btn');
    const todoList = document.getElementById('todo-list');
    const filterSelect = document.getElementById('filter-select');
    const deleteAllBtn = document.getElementById('delete-all-btn');
    const noTaskMsg = document.getElementById('no-task-msg');

    let todos = [];

    // --- Core Functions ---

    const renderTodos = (filter = 'all') => {
        todoList.innerHTML = '';
        
        const filteredTodos = todos.filter(todo => {
            if (filter === 'completed') return todo.completed;
            if (filter === 'uncompleted') return !todo.completed;
            return true;
        });

        if (filteredTodos.length === 0) {
            noTaskMsg.style.display = 'block';
        } else {
            noTaskMsg.style.display = 'none';
            filteredTodos.forEach((todo, index) => {
                const tr = document.createElement('tr');
                tr.innerHTML = `
                    <td class="${todo.completed ? 'completed-text' : ''}">${todo.task}</td>
                    <td>${todo.date}</td>
                    <td>
                        <span class="status-badge ${todo.completed ? 'status-done' : 'status-pending'}" 
                              onclick="toggleComplete(${todo.id})" style="cursor:pointer">
                            ${todo.completed ? 'Done' : 'Pending'}
                        </span>
                    </td>
                    <td>
                        <button class="delete-task" onclick="deleteTodo(${todo.id})">DELETE</button>
                    </td>
                `;
                todoList.appendChild(tr);
            });
        }
    };

    const addTodo = () => {
        const task = todoInput.value.trim();
        const date = dateInput.value;

        // Validation
        if (!task || !date) {
            alert("Harap isi semua field (Tugas & Tanggal)!");
            return;
        }

        const newTodo = {
            id: Date.now(),
            task,
            date,
            completed: false
        };

        todos.push(newTodo);
        todoInput.value = '';
        dateInput.value = '';
        renderTodos(filterSelect.value);
    };

    // --- Global Actions (Attached to Window for simplicity) ---

    window.deleteTodo = (id) => {
        todos = todos.filter(t => t.id !== id);
        renderTodos(filterSelect.value);
    };

    window.toggleComplete = (id) => {
        todos = todos.map(t => {
            if (t.id === id) t.completed = !t.completed;
            return t;
        });
        renderTodos(filterSelect.value);
    };

    // --- Event Listeners ---

    addBtn.addEventListener('click', addTodo);

    filterSelect.addEventListener('change', (e) => {
        renderTodos(e.target.value);
    });

    deleteAllBtn.addEventListener('click', () => {
        if (todos.length > 0 && confirm("Hapus semua tugas?")) {
            todos = [];
            renderTodos();
        }
    });

    // Initial Render
    renderTodos();
});