import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RichTextEditor from './RichTextEditor';

export default function AddNote({ onAddNote }) {
  const navigate = useNavigate();
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Ideas');
  const [content, setContent] = useState(''); // 这里存储 HTML 格式的内容

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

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

    const newNote = {
      id: Date.now(),
      title: title.trim(),
      category: category,
      content: content, // 带排版格式的内容
      date: formattedDate
    };

    if (onAddNote) onAddNote(newNote);
    navigate('/');
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          <h2 className="fw-normal mb-4">Add Note</h2>
          <div className="card shadow-sm border-0 rounded-3 p-4 bg-white">
            <form onSubmit={handleSubmit}>

              {/* Title 输入框 */}
              <div className="position-relative mb-4">
                <label className="position-absolute bg-white px-1 text-muted" style={{ top: '-10px', left: '12px', fontSize: '0.75rem', zIndex: 1 }}>
                  Title
                </label>
                <input
                  type="text"
                  className="form-control py-2 px-3"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </div>

              {/* Category 下拉框 */}
              <div className="position-relative mb-4">
                <label className="position-absolute bg-white px-1 text-muted" style={{ top: '-10px', left: '12px', fontSize: '0.75rem', zIndex: 1 }}>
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

              {/* 使用带功能的富文本编辑器组件 */}
              <div className="mb-4">
                <label className="text-muted small mb-1 d-block">Content</label>
                <RichTextEditor 
                  value={content} 
                  onChange={setContent} 
                />
              </div>

              {/* 按钮区域 */}
              <div className="d-flex justify-content-end gap-2 pt-2">
                <button type="submit" className="btn btn-primary px-4 text-uppercase">
                  ADD NOTE
                </button>
                <button type="button" onClick={() => navigate('/')} className="btn btn-outline-primary px-4 text-uppercase">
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