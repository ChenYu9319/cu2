import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function CategoriesPage() {
  // 分类列表状态
  const [categories, setCategories] = useState(['Personal', 'Work', 'Ideas']);
  // 新增分类输入框
  const [newCategory, setNewCategory] = useState('');
  // 正在编辑的分类索引及新名称
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingText, setEditingText] = useState('');

  // 添加分类
  const handleAddCategory = (e) => {
    e.preventDefault();
    if (newCategory.trim() && !categories.includes(newCategory.trim())) {
      setCategories([...categories, newCategory.trim()]);
      setNewCategory('');
    }
  };

  // 删除分类
  const handleDelete = (index) => {
    setCategories(categories.filter((_, i) => i !== index));
  };

  // 开始编辑
  const handleStartEdit = (index) => {
    setEditingIndex(index);
    setEditingText(categories[index]);
  };

  // 保存编辑
  const handleSaveEdit = (index) => {
    if (editingText.trim()) {
      const updated = [...categories];
      updated[index] = editingText.trim();
      setCategories(updated);
    }
    setEditingIndex(null);
  };

  return (
    <div className="container py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-md-10 col-lg-8">
          {/* 页面标题 */}
          <h2 className="fw-normal mb-4">Manage Categories</h2>

          {/* 上方卡片：添加新分类 */}
          <div className="card border rounded-3 p-4 bg-white mb-4 shadow-sm" style={{ borderColor: '#e0e0e0' }}>
            <h6 className="fw-normal mb-3 text-dark">Add New Category</h6>
            <form onSubmit={handleAddCategory} className="d-flex gap-2">
              <input
                type="text"
                className="form-control py-2 px-3 shadow-none"
                placeholder="Category Name"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
              />
              <button 
                type="submit" 
                className="btn text-white text-uppercase px-4 fw-semibold"
                style={{ backgroundColor: '#1976d2', border: 'none', minWidth: '80px' }}
              >
                ADD
              </button>
            </form>
          </div>

          {/* 下方卡片：已存在的分类列表 */}
          <div className="card border rounded-3 p-4 bg-white shadow-sm" style={{ borderColor: '#e0e0e0' }}>
            <h6 className="fw-normal mb-3 text-dark">
              Existing Categories ({categories.length})
            </h6>

            <div className="list-group list-group-flush border-top">
              {categories.map((category, index) => (
                <div 
                  key={index} 
                  className="list-group-item d-flex justify-content-between align-items-center py-3 px-0 border-bottom bg-transparent"
                >
                  {/* 行内编辑模式 */}
                  {editingIndex === index ? (
                    <div className="d-flex gap-2 w-100 me-3">
                      <input
                        type="text"
                        className="form-control form-control-sm"
                        value={editingText}
                        onChange={(e) => setEditingText(e.target.value)}
                        autoFocus
                      />
                      <button 
                        onClick={() => handleSaveEdit(index)} 
                        className="btn btn-sm text-white"
                        style={{ backgroundColor: '#1976d2' }}
                      >
                        Save
                      </button>
                      <button 
                        onClick={() => setEditingIndex(null)} 
                        className="btn btn-sm btn-secondary"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    /* 正常显示模式 */
                    <>
                      {/* 改为 text-dark 深色字 */}
                      <span className="text-dark">{category}</span>
                      <div className="d-flex align-items-center gap-3">
                        {/* 实心编辑图标 bi-pencil-fill */}
                        <button 
                          onClick={() => handleStartEdit(index)}
                          className="btn btn-link p-0 text-secondary border-0 bg-transparent"
                          title="Edit"
                        >
                          <i className="bi bi-pencil-fill" style={{ fontSize: '0.9rem' }}></i>
                        </button>
                        {/* 实心删除图标 bi-trash-fill */}
                        <button 
                          onClick={() => handleDelete(index)}
                          className="btn btn-link p-0 text-secondary border-0 bg-transparent"
                          title="Delete"
                        >
                          <i className="bi bi-trash-fill" style={{ fontSize: '0.9rem' }}></i>
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}

              {categories.length === 0 && (
                <div className="text-muted text-center py-4">
                  No categories found.
                </div>
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}