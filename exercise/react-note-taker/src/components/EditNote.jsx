import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import RichTextEditor from './RichTextEditor';

export default function EditNote({ onSaveNote }) {
  const navigate = useNavigate();
  const location = useLocation();

  // 从路由 state 获取要编辑的笔记数据（如果没有则使用默认空数据）
  const noteToEdit = location.state?.note || {
    id: null,
    title: '',
    category: 'Ideas',
    content: ''
  };

  // 表单状态
  const [title, setTitle] = useState(noteToEdit.title);
  const [category, setCategory] = useState(noteToEdit.category);
  const [content, setContent] = useState(noteToEdit.content || '');

  // 如果直接访问 /edit 且没有传入 note 数据，自动退回首页
  useEffect(() => {
    if (!location.state?.note) {
      console.warn('No note data provided for editing, redirecting to Home...');
      // 可根据实际需求取消下面注释以自动返回首页：
      // navigate('/');
    }
  }, [location, navigate]);

  // 保存修改
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    // 格式化当前更新时间
    const now = new Date();
    const formattedDate = now.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }) + ' ' + now.toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });

    const updatedNote = {
      ...noteToEdit,
      title: title.trim(),
      category: category,
      content: content,
      date: formattedDate // 更新最近修改时间
    };

    if (onSaveNote) {
      onSaveNote(updatedNote);
    }

    console.log('Saved Note:', updatedNote);
    navigate('/'); // 保存后返回首页
  };

  // 取消操作
  const handleCancel = () => {
    navigate('/');
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          {/* 页面标题 */}
          <h2 className="fw-normal mb-4">Edit Note</h2>

          {/* 表单外层白色卡片 */}
          <div className="card shadow-sm border-0 rounded-3 p-4 bg-white">
            <form onSubmit={handleSubmit}>

              {/* Title 输入框 */}
              <div className="position-relative mb-4">
                <label 
                  className="position-absolute bg-white px-1 text-muted" 
                  style={{ top: '-10px', left: '12px', fontSize: '0.75rem', zIndex: 1 }}
                >
                  Title
                </label>
                <input
                  type="text"
                  className="form-control py-2 px-3"
                  placeholder="Enter title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Category 下拉框 */}
              <div className="position-relative mb-4">
                <label 
                  className="position-absolute bg-white px-1 text-muted" 
                  style={{ top: '-10px', left: '12px', fontSize: '0.75rem', zIndex: 1 }}
                >
                  Category
                </label>
                <select
                  className="form-select py-2 px-3"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option value="Ideas">Ideas</option>
                  <option value="Personal">Personal</option>
                  <option value="Work">Work</option>
                </select>
              </div>

              {/* 富文本 Content 编辑区域 */}
              <div className="mb-4">
                <label className="text-muted small mb-1 d-block">Content</label>
                <RichTextEditor 
                  value={content} 
                  onChange={setContent}
                  placeholder="Enter note content..."
                />
              </div>

              {/* 底部操作按钮 */}
              <div className="d-flex justify-content-end gap-2 pt-2">
                <button 
                  type="submit" 
                  className="btn btn-primary px-4 fw-semibold text-uppercase"
                  style={{ backgroundColor: '#1976d2', borderColor: '#1976d2' }}
                >
                  SAVE NOTE
                </button>
                <button 
                  type="button" 
                  onClick={handleCancel} 
                  className="btn btn-outline-primary px-4 text-uppercase"
                  style={{ color: '#1976d2', borderColor: '#1976d2' }}
                >
                  CANCEL
                </button>
              </div>

            </form>
          </div>
        </div>
      </div>
    </div>
  );
}