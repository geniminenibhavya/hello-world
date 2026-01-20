
import './App.css';
import  {useState} from 'react';




function App() {
  let [todoInput, setTodoInput] = useState("test");
  let [todoList, updateTodoList] = useState(
    [
      {id: 1, task: 'Learn React'},
      {id: 2, task: 'Learn Angular'}
    ]
  );
  function addNewTodo(newTodo)
  {
    let newTodoItem = {id: todoList.length + 1, task: newTodo};
    let updatedTodoList = [...todoList, newTodoItem];
    updateTodoList (updatedTodoList);
    setTodoInput("");
  }
  function deletetTodos(id){
    let filteredTodos = todoList.filter( (todo) => todo.id !== id );
    updateTodoList(filteredTodos);
  }
return (
  <div className="container mt-5">
    <h3 className="text-center">Todo App using React!</h3>
    <div className="input-group" >
      <input type="text" className="form-control" value={todoInput} onChange={(e) => setTodoInput(e.target.value)}/>
      <button className="btn btn-primary" onClick={()=> addNewTodo(todoInput)}>Add</button>
      </div>
      <ul className="list-group mt-4">
       {
       todoList.map( (todo) => {
      return (
        <li className="list-group-item">
        <p>{todo.task}</p>
        <button className="btn btn-danger" onClick={()=>{
          deletetTodos(todo.id)
        }}>×</button>
        </li>
      )})
    }
    </ul>
    </div>
    
)
}

export default App;
