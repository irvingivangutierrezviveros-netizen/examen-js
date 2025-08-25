 let tasks = [];

    function addTask() {
      const input = document.getElementById('agregarTarea');
      const text = input.value.trim();
      if (text) {
        tasks.push({ text, completed: false });
        input.value = '';
        renderTasks();
      }
    }

    function toggleTask(index) {
      tasks[index].completed = !tasks[index].completed;
      renderTasks();
    }

    function deleteTask(index) {
      tasks.splice(index, 1);
      renderTasks();
    }

    function editTask(index) {
      const newText = prompt("Editar tarea:", tasks[index].text);
      if (newText !== null) {
        tasks[index].text = newText.trim();
        renderTasks();
      }
    }

    function renderTasks() {
      const taskList = document.getElementById('listaTareas');
      taskList.innerHTML = '';

      let completed = 0;
      let incomplete = 0;

      tasks.forEach((task, index) => {
        const div = document.createElement('div');
        div.className = 'tarea';

        const span = document.createElement('span');
        span.textContent = task.text;
        if (task.completed) {
          span.classList.add('completado');
          completed++;
        } else {
          incomplete++;
        }

        span.onclick = () => toggleTask(index);

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Editar';
        editBtn.onclick = () => editTask(index);

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.onclick = () => deleteTask(index);

        div.appendChild(span);
        div.appendChild(editBtn);
        div.appendChild(deleteBtn);
        taskList.appendChild(div);
      });

      document.getElementById('completada').textContent = completed;
      document.getElementById('incompleta').textContent = incomplete;
    }