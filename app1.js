import render from "./render.js";
import { addTodo, deleteTodo, tooglecompleted} from "./store.js";


window.addEventListener("todoschange",()=>{
render()
});// todos : [] / arrays reference types




// try to get store from local storage 
 const storeFromLocalStorage = JSON.parse(localStorage.getItem("store"))
  if(storeFromLocalStorage?.todos.length > 0){
      storeFromLocalStorage.todos = storeFromLocalStorage.todos;
  }else{
    localStorage.setItem("store",JSON.stringify(store));
    render();
  }

 // form get 

const form = document.querySelector("#form");
const todoTitleInput = document.querySelector(".todo-title-input");
form.addEventListener("submit",(e) => {
    e.preventDefault();
    const todotitle = todoTitleInput.value;
const newTodo ={id: crypto.randomUUID(),title:todotitle, completed: false}
addTodo(newTodo);
});


const todos = document.querySelector(".todos");

todos.addEventListener("click",(e) =>{
    const target = e.target;
if(e.target.classList.contains("delete-todo-button")){
    console.log("you clicked on cross button");
   const id = target.closest(".todo").dataset.id
deleteTodo(id);
}
});
   
todos.addEventListener("change", (e) =>{
    const target = e.target;
     if(target.classList.contains("todo-checkbox")){
       const id = target.closest(".todo").dataset.id;
     const completed = target.checked;
     tooglecompleted(id,completed)
    
       console.log(target.checked);
         console.log(id);
     }
});


