import store from "./store.js"


function render (){
const todos = document.querySelector(".todos");


const todoElements = store.todos.map((todo) =>`    <li class="todo" data-id=${todo.id}>
        <span class="todo-little ${todo.completed ? "completed" : ""}">${todo.title}</span>
        <div class="toogle-delete">
      <input type="checkbox" name="completed" class="todo-checkbox"${
        todo.completed ? "checked" : ""
      }>
      <button class="delete-todo-button">x</button>

        </div>
        </li>`
)
.join("")
 todos.innerHTML = todoElements;
}

export default render;