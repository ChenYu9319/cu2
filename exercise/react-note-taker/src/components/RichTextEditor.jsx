import React, { useRef, useEffect } from 'react';

export default function RichTextEditor({ value, onChange, placeholder = 'Enter note content...' }) {
  const editorRef = useRef(null);

  // 同步外部传入的 content 到 contentEditable div
  useEffect(() => {
    if (editorRef.current && value !== editorRef.current.innerHTML) {
      editorRef.current.innerHTML = value || '';
    }
  }, [value]);

  // 执行富文本格式化命令
  const executeCommand = (command, argument = null) => {
    document.execCommand(command, false, argument);
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  // 监听文本输入与修改
  const handleInput = () => {
    if (editorRef.current) {
      onChange(editorRef.current.innerHTML);
    }
  };

  return (
    <div className="border rounded-2 overflow-hidden bg-white">
      {/* 顶部工具栏 */}
      <div className="bg-light border-bottom p-2 d-flex align-items-center flex-wrap gap-2 text-secondary small select-none">
        
        {/* 撤销 / 重做 */}
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1"
          onClick={() => executeCommand('undo')} 
          title="Undo"
        >
          <i className="bi bi-arrow-counterclockwise"></i>
        </button>
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1"
          onClick={() => executeCommand('redo')} 
          title="Redo"
        >
          <i className="bi bi-arrow-clockwise"></i>
        </button>

        <span className="border-end mx-1" style={{ height: '18px' }}></span>

        {/* 文本格式：加粗、斜体、下划线、删除线 */}
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1 fw-bold"
          onClick={() => executeCommand('bold')} 
          title="Bold"
        >
          B
        </button>
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1 fst-italic"
          onClick={() => executeCommand('italic')} 
          title="Italic"
        >
          I
        </button>
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1 text-decoration-underline"
          onClick={() => executeCommand('underline')} 
          title="Underline"
        >
          U
        </button>
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1 text-decoration-line-through"
          onClick={() => executeCommand('strikeThrough')} 
          title="Strikethrough"
        >
          S
        </button>

        <span className="border-end mx-1" style={{ height: '18px' }}></span>

        {/* 列表：无序列表、有序列表 */}
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1"
          onClick={() => executeCommand('insertUnorderedList')} 
          title="Bullet List"
        >
          <i className="bi bi-list-ul"></i>
        </button>
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1"
          onClick={() => executeCommand('insertOrderedList')} 
          title="Numbered List"
        >
          <i className="bi bi-list-ol"></i>
        </button>

        <span className="border-end mx-1" style={{ height: '18px' }}></span>

        {/* 插入链接 */}
        <button 
          type="button" 
          className="btn btn-sm btn-light border-0 px-2 py-1"
          onClick={() => {
            const url = prompt('Enter URL:');
            if (url) executeCommand('createLink', url);
          }} 
          title="Insert Link"
        >
          <i className="bi bi-link-45deg"></i>
        </button>

        {/* 样式下拉框 */}
        <select 
          className="form-select form-select-sm border-0 bg-transparent ms-auto" 
          style={{ width: 'auto', cursor: 'pointer' }}
          onChange={(e) => executeCommand('formatBlock', e.target.value)}
          defaultValue="p"
        >
          <option value="p">Normal</option>
          <option value="h1">Heading 1</option>
          <option value="h2">Heading 2</option>
          <option value="pre">Code Block</option>
        </select>
      </div>

      {/* 富文本编辑核心区域 */}
      <div
        ref={editorRef}
        contentEditable
        onInput={handleInput}
        className="p-3 text-dark"
        style={{ 
          minHeight: '180px', 
          outline: 'none',
          wordBreak: 'break-word'
        }}
        data-placeholder={placeholder}
      ></div>
    </div>
  );
}