// Sir Code
import TodoItem from "./TodoItem";

function TodoList({ todos, toggleIsCompleted, deleteTodo }) {
    return (
        <ul className="list-group">
            {todos.map((todo) => (
                <TodoItem key={todo.id} task_id={todo.id} task_name={todo.label} task_done={todo.isCompleted} toggleIsCompleted={toggleIsCompleted} deleteTodo={deleteTodo} />
            ))}
        </ul>
    );
}

export default TodoList;

// import TodoItem from "./TodoItem";

// function Todolist({ todos = [], onToggleTodo, onDeleteTodo }) {
//   // 如果没有任务时的提示
//   if (todos.length === 0) {
//     return <p className="text-muted text-center my-3">No tasks left!</p>;
//   }

//   return (
//     <ul className="list-group">
//       {todos.map((todo) => (
//         <TodoItem
//           key={todo.id}
//           task_name={todo.label}
//           task_done={todo.isCompleted}
//           onToggle={() => onToggleTodo(todo.id)}
//           onDelete={() => onDeleteTodo(todo.id)}
//         />
//       ))}
//     </ul>
//   );
// }

// export default Todolist;