import TodoItem from "./TodoItem";

function Todolist({ todos = [], onToggleTodo, onDeleteTodo }) {
  // 如果没有任务时的提示
  if (todos.length === 0) {
    return <p className="text-muted text-center my-3">No tasks left!</p>;
  }

  return (
    <ul className="list-group">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          task_name={todo.text}
          task_done={todo.completed}
          onToggle={() => onToggleTodo(todo.id)}
          onDelete={() => onDeleteTodo(todo.id)}
        />
      ))}
    </ul>
  );
}

export default Todolist;