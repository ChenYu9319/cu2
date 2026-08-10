import React, { useState } from 'react';
import { Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

import AddNote from './components/AddNote';
import EditNote from './components/EditNote';
import CategoriesPage from './components/CategoriesPage';

// 首页：笔记列表组件
function Home({ notes, onDeleteNote }) {
  const navigate = useNavigate();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('last_updated');

  // 1. 过滤分类
  const filteredNotes = notes.filter((note) => {
    if (selectedCategory === 'all') return true;
    return note.category.toLowerCase() === selectedCategory.toLowerCase();
  });

  // 2. 排序
  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortBy === 'title') {
      return a.title.localeCompare(b.title);
    }
    return b.id - a.id;
  });

  return (
    <div className="container-fluid px-5 py-4">
      {/* 标题与分类下拉 */}
      <div className="d-flex justify-content-between align-items-center mb-4 flex-wrap gap-3">
        <h2 className="fw-normal mb-0 ms-lg-4">All Notes ({sortedNotes.length})</h2>
        <div className="d-flex gap-3 me-lg-4">
          
          {/* Category 下拉选择框 */}
          <div className="position-relative bg-white rounded" style={{ minWidth: '150px' }}>
            <label 
              className="position-absolute bg-white px-1 text-muted" 
              style={{ top: '-10px', left: '10px', fontSize: '0.75rem', zIndex: 1 }}
            >
              Category
            </label>
            <select 
              className="form-select border pt-2 pb-2 shadow-none"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              style={{ fontSize: '0.9rem' }}
            >
              <option value="all">All Categories</option>
              <option value="ideas">Ideas</option>
              <option value="personal">Personal</option>
              <option value="work">Work</option>
            </select>
          </div>

          {/* Sort By 下拉选择框 */}
          <div className="position-relative bg-white rounded" style={{ minWidth: '150px' }}>
            <label 
              className="position-absolute bg-white px-1 text-muted" 
              style={{ top: '-10px', left: '10px', fontSize: '0.75rem', zIndex: 1 }}
            >
              Sort By
            </label>
            <select 
              className="form-select border pt-2 pb-2 shadow-none"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              style={{ fontSize: '0.9rem' }}
            >
              <option value="last_updated">Last Updated</option>
              <option value="title">Title</option>
            </select>
          </div>

        </div>
      </div>

      {/* 卡片列表 */}
      <div className="row g-4 px-lg-4">
        {sortedNotes.map((note) => (
          <div className="col-12 col-md-6 col-lg-4 col-xl-3" key={note.id}>
            <div className="card h-100 border rounded-3 bg-white shadow-sm" style={{ borderColor: '#e0e0e0' }}>
              <div className="card-body d-flex flex-column justify-content-between p-3">
                <div>
                  <h5 className="card-title fw-normal mb-3 text-dark">{note.title}</h5>
                  <span 
                    className="badge rounded-pill fw-normal text-secondary bg-light border px-2 py-1 mb-3"
                    style={{ backgroundColor: '#f0f0f0', fontSize: '0.75rem' }}
                  >
                    {note.category}
                  </span>
                  <p className="card-text text-muted small mb-3" style={{ fontSize: '0.8rem' }}>
                    {note.date}
                  </p>
                </div>

                <div className="d-flex align-items-center gap-3 pt-2">
                  {/* EDIT 按钮 */}
                  <button 
                    onClick={() => navigate('/edit', { state: { note } })} 
                    className="btn btn-link p-0 text-primary text-decoration-none fw-semibold small d-flex align-items-center"
                    style={{ fontSize: '0.8rem' }}
                  >
                    <i className="bi bi-pencil-fill me-1" style={{ fontSize: '0.75rem' }}></i>EDIT
                  </button>

                  {/* DELETE 按钮 */}
                  <button 
                    onClick={() => onDeleteNote(note.id)} 
                    className="btn btn-link p-0 text-danger text-decoration-none fw-semibold small d-flex align-items-center"
                    style={{ fontSize: '0.8rem' }}
                  >
                    <i className="bi bi-trash-fill me-1" style={{ fontSize: '0.75rem' }}></i>DELETE
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {sortedNotes.length === 0 && (
          <div className="col-12 text-center text-muted py-5">
            No notes found.
          </div>
        )}
      </div>
    </div>
  );
}

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  // 初始笔记数据
  const [notes, setNotes] = useState([
    { id: 1, title: 'Which theme should we pick?', category: 'Ideas', content: '', date: 'Jul 20, 2025 6:58 PM' },
    { id: 2, title: 'Project making week', category: 'Personal', content: '', date: 'Jul 20, 2025 6:58 PM' },
    { id: 3, title: 'Assignment Sheets', category: 'Work', content: '', date: 'Jul 20, 2025 6:57 PM' }
  ]);

  const handleAddNote = (newNote) => setNotes([newNote, ...notes]);
  const handleSaveNote = (updatedNote) => setNotes(notes.map((n) => (n.id === updatedNote.id ? updatedNote : n)));
  const handleDeleteNote = (id) => setNotes(notes.filter((note) => note.id !== id));

  // 获取 Navbar 按钮样式（严格还原截图中的高亮样式）
  const getNavBtnClass = (path) => {
    const isActive = location.pathname === path;
    return `btn border-0 text-white d-flex align-items-center px-3 py-1.5 rounded-2 text-uppercase fw-normal ${
      isActive ? 'shadow-sm' : ''
    }`;
  };

  const getNavBtnStyle = (path) => {
    const isActive = location.pathname === path;
    return isActive
      ? { 
          backgroundColor: 'rgba(255, 255, 255, 0.18)', 
          border: '1px solid rgba(255, 255, 255, 0.35)',
          fontSize: '0.825rem' 
        }
      : { 
          backgroundColor: 'transparent', 
          fontSize: '0.825rem',
          opacity: 0.9 
        };
  };

  return (
    <div className="bg-white min-vh-100 position-relative pb-5">
      {/* 顶部 Header 导航 */}
      <nav 
        className="navbar navbar-expand navbar-dark px-4 shadow-sm" 
        style={{ backgroundColor: '#1976d2' }} // 精准的 Material Blue 主色调
      >
        <span 
          className="navbar-brand mb-0 h1 fs-5 fw-normal me-4 text-white" 
          style={{ cursor: 'pointer' }} 
          onClick={() => navigate('/')}
        >
          My Notes App
        </span>
        <div className="navbar-nav gap-2">
          {/* ALL NOTES */}
          <button 
            className={getNavBtnClass('/')} 
            style={getNavBtnStyle('/')} 
            onClick={() => navigate('/')}
          >
            <i className="bi bi-house-door-fill me-2" style={{ fontSize: '0.9rem' }}></i>ALL NOTES
          </button>

          {/* ADD NOTE */}
          <button 
            className={getNavBtnClass('/add')} 
            style={getNavBtnStyle('/add')} 
            onClick={() => navigate('/add')}
          >
            <i className="bi bi-plus-lg me-2" style={{ fontSize: '0.9rem' }}></i>ADD NOTE
          </button>

          {/* CATEGORIES */}
          <button 
            className={getNavBtnClass('/categories')} 
            style={getNavBtnStyle('/categories')} 
            onClick={() => navigate('/categories')}
          >
            <i className="bi bi-diagram-3-fill me-2" style={{ fontSize: '0.9rem' }}></i>CATEGORIES
          </button>
        </div>
      </nav>

      {/* 路由匹配页面 */}
      <Routes>
        <Route path="/" element={<Home notes={notes} onDeleteNote={handleDeleteNote} />} />
        <Route path="/add" element={<AddNote onAddNote={handleAddNote} />} />
        <Route path="/edit" element={<EditNote onSaveNote={handleSaveNote} />} />
        <Route path="/categories" element={<CategoriesPage />} />
      </Routes>

      {/* 右下角 Floating Add 悬浮按钮 */}
      {location.pathname !== '/add' && (
        <button 
          onClick={() => navigate('/add')}
          className="btn btn-primary rounded-circle shadow position-fixed d-flex align-items-center justify-content-center border-0"
          style={{ 
            width: '56px', 
            height: '56px', 
            bottom: '30px', 
            right: '30px', 
            zIndex: 1000,
            backgroundColor: '#1976d2'
          }}
        >
          <i className="bi bi-plus-lg fs-4 text-white"></i>
        </button>
      )}
    </div>
  );
}