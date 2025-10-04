const todoList = [{name:'', dueDate:''}];
renderTodoList();

function renderTodoList(){
    let todolistHTML = '';

    for(let i= 0; i < todoList.length; i++){
        const todoObject = todoList[i];
        const name = todoObject.name;
        const dueDate = todoObject.dueDate;
        const html = `
            
                <div>${name} </div>
                <div>${dueDate}</div>
                <button onclick="
                    todoList.splice(${i},1);
                    renderTodoList();
                    " class="delete-todo-button">Delete
                </button>
            `;
        todolistHTML += html;
    }
    document.querySelector('.js-todo-list')
        .innerHTML = todolistHTML;
}

function addTodo(){
    const inputElement = document.querySelector
        ('.js-name-input');
    const inputDateElement = document.querySelector
        ('.js-todo-date-list');
    const name = inputElement.value;
    const dueDate = inputDateElement.value;
    todoList.push({
        name: name,
        dueDate: dueDate
    });
    inputElement.value ='';
    inputDateElement.value='';
    renderTodoList();
}