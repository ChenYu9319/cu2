function TodoItem({ task_name, task_done, onToggle, onDelete }) {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <div>
        {/* 点击切换完成状态 */}
        <button
          className={`btn btn-sm ${task_done ? "btn-success" : "btn-light"}`}
          onClick={onToggle}
        >
          <i className={`bi ${task_done ? "bi-check-square" : "bi-square"}`}></i>
        </button>
        <span
          className={`ms-2 ${
            task_done ? "text-decoration-line-through text-muted" : ""
          }`}
        >
          {task_name}
        </span>
      </div>
      <div>
        {/* 点击删除当前项 */}
        <button className="btn btn-sm btn-danger" onClick={onDelete}>
          <i className="bi bi-trash"></i>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;