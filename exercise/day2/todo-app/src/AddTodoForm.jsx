// Sir Code
import { useState } from "react";

function AddTodoForm({ addToDo }) {
    const [label, setLabel] = useState("")

    const handleSubmit = (e) => {
        e.preventDefault();
        addToDo(label)
        setLabel("")
    }

    return (
        <div className="mt-4">
            <form className="d-flex justify-content-between align-items-center" onSubmit={handleSubmit}>
                <input type="text" className="form-control" placeholder="Add new item..."
                value={label} onChange={(e) => setLabel(e.target.value)} required />
                <button className="btn btn-primary btn-sm rounded ms-2">Add</button>
            </form>
        </div>
    );
}

export default AddTodoForm;

// import { useState } from "react";

// function AddTodoForm({ onAddTodo }) {
//   const [text, setText] = useState("");

//   const handleSubmit = (e) => {
//     e.preventDefault(); // 阻止表单提交刷新页面
//     if (!text.trim()) return; // 校验防止输入空内容

//     if (onAddTodo) {
//       onAddTodo(text.trim());
//     }
//     setText(""); // 提交后清空输入框
//   };

//   return (
//     <div className="mt-4">
//       <form
//         className="d-flex justify-content-between align-items-center"
//         onSubmit={handleSubmit}
//       >
//         <input
//           type="text"
//           className="form-control"
//           placeholder="Add new item..."
//           value={text}
//           onChange={(e) => setText(e.target.value)}
//           required
//         />
//         <button type="submit" className="btn btn-primary btn-sm rounded ms-2">
//           Add
//         </button>
//       </form>
//     </div>
//   );
// }

// export default AddTodoForm;