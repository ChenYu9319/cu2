// Sir Cide
// import { useState } from "react";
// import AddTodoForm from "./AddTodoForm";
// import TodoList from "./Todolist";

// function App() {
//     const [todos, setTodos] = useState([
//         {
//             id: 1,
//             label: "Task 1",
//             isCompleted: true,
//         },
//         {
//             id: 2,
//             label: "Task 2",
//             isCompleted: false,
//         },
//         {
//             id: 3,
//             label: "Task 3",
//             isCompleted: false,
//         },
//     ]);

//     const toggleIsCompleted = (taskId) => {
//         setTodos(todos.map((todo) => (todo.id === taskId ? { ...todo, isCompleted: !todo.isCompleted } : todo)));
//     }

//     const deleteTodo = (id) => {
//         setTodos(todos.filter((todo) => todo.id != id))
//     }
    
//     const addToDo = (label) => {
//         setTodos([...todos,
//             {
//                 id: todos.length + 1,
//                 label: label,
//                 isCompleted: false
//             }
//         ])
//     }


//     return (
//         <>
//             <div className="card rounded shadow-sm" style={{ maxWidth: "500px", margin: "60px auto" }}>
//                 <div className="card-body">
//                     <h3 className="card-title mb-3">My Todo List</h3>
//                     <TodoList todos={todos} toggleIsCompleted={toggleIsCompleted} deleteTodo={deleteTodo} />
//                     <AddTodoForm addToDo={addToDo} />
//                 </div>
//             </div>
//         </>
//     );
// }

// export default App;


// import { useState, useEffect } from "react";
// import AddTodoList from "./AddTodoForm";
// import Todolist from "./TodoList";

// function App() {
//   // 1. 初始状态设为空数组 []，准备从 localStorage 读取
//   const [todos, setTodos] = useState([]);
  
//   // 标志位：防止初始渲染时用空数组覆盖了 localStorage
//   const [isLoaded, setIsLoaded] = useState(false);

//   // 2. 效应 1：页面挂载时从 localStorage 加载数据（仅运行一次 []）
//   useEffect(() => {
//     const savedTodos = localStorage.getItem("todos");
//     if (savedTodos) {
//       setTodos(JSON.parse(savedTodos));
//     } else {
//       // 如果 localStorage 里面没有保存过数据，提供默认任务
//       setTodos([
//         { id: 1, label: "Task 1", isCompleted: true },
//         { id: 2, label: "Task 2", isCompleted: false },
//         { id: 3, label: "Task 3", isCompleted: false },
//       ]);
//     }
//     setIsLoaded(true); // 标记加载完成
//   }, []);

//   // 3. 效应 2：只要 todos 发生变化，就保存到 localStorage（依赖项 [todos, isLoaded]）
//   useEffect(() => {
//     if (isLoaded) {
//       localStorage.setItem("todos", JSON.stringify(todos));
//     }
//   }, [todos, isLoaded]);

//   const handleAddTodo = (label) => {
//     const newTodo = {
//       // 💡 建议使用 Date.now() 生成唯一 id，避免删除部分任务后 id 重复
//       id: Date.now(),
//       label: label,
//       isCompleted: false,
//     };
//     setTodos([...todos, newTodo]);
//   };

//   const handleToggleTodo = (id) => {
//     setTodos(
//       todos.map((todo) =>
//         todo.id === id ? { ...todo, isCompleted: !todo.isCompleted } : todo
//       )
//     );
//   };

//   const handleDeleteTodo = (id) => {
//     setTodos(todos.filter((todo) => todo.id !== id));
//   };

//   return (
//     <div
//       className="card rounded shadow-sm"
//       style={{ maxWidth: "500px", margin: "60px auto" }}
//     >
//       <div className="card-body">
//         <h3 className="card-title mb-3">My Todo List</h3>
//         {/* 把数据和操作函数传给子组件 */}
//         <Todolist
//           todos={todos}
//           onToggleTodo={handleToggleTodo}
//           onDeleteTodo={handleDeleteTodo}
//         />
//         <AddTodoList onAddTodo={handleAddTodo} />
//       </div>
//     </div>
//   );
// }

// export default App;

// Test
import { useState, useEffect } from "react";
import AddTodoForm from "./AddTodoForm";
import TodoList from "./Todolist";

function App() {
    const [todos, setTodos] = useState([]);
    // 用来标记数据是否已经从 localStorage 加载完成
    const [isLoaded, setIsLoaded] = useState(false);

    // 1. 首次加载：从 localStorage 读取数据 (仅执行一次)
    useEffect(() => {
        const savedTodos = localStorage.getItem("todos");
        if (savedTodos) {
            setTodos(JSON.parse(savedTodos));
        } else {
            // 如果本地没有数据，可以提供初始默认任务
            setTodos([
                { id: 1, label: "Task 1", isCompleted: true },
                { id: 2, label: "Task 2", isCompleted: false },
                { id: 3, label: "Task 3", isCompleted: false },
            ]);
        }
        // 读取完成后，把标记设为 true
        setIsLoaded(true);
    }, []);

    // 2. 状态改变：把最新数据存入 localStorage
    useEffect(() => {
        // 只有当数据已经加载完成之后，才允许写入，防止初始空数组覆盖本地存储
        if (isLoaded) {
            localStorage.setItem("todos", JSON.stringify(todos));
        }
    }, [todos, isLoaded]);

    const toggleIsCompleted = (taskId) => {
        setTodos(
            todos.map((todo) =>
                todo.id === taskId ? { ...todo, isCompleted: !todo.isCompleted } : todo
            )
        );
    };

    const deleteTodo = (id) => {
        setTodos(todos.filter((todo) => todo.id !== id));
    };

    const addToDo = (label) => {
        setTodos([
            ...todos,
            {
                id: Date.now(), // 使用时间戳生成唯一 id，避免重复
                label: label,
                isCompleted: false,
            },
        ]);
    };

    return (
        <div className="card rounded shadow-sm" style={{ maxWidth: "500px", margin: "60px auto" }}>
            <div className="card-body">
                <h3 className="card-title mb-3">My Todo List</h3>
                <TodoList todos={todos} toggleIsCompleted={toggleIsCompleted} deleteTodo={deleteTodo} />
                <AddTodoForm addToDo={addToDo} />
            </div>
        </div>
    );
}

export default App;