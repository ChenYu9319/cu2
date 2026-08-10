import React, { useState } from "react";
import { Box, Typography, TextField, Button, Paper, List, ListItem, ListItemText, IconButton, Divider } from "@mui/material";

export const PersonalNotes = ({ notes = [], onAddNote, onDeleteNote, currentPage }) => {
    // 1. 本地状态管理：新增笔记的文本、关联页码、以及校验错误信息
    const [text, setText] = useState("");
    const [page, setPage] = useState("");
    const [error, setError] = useState("");

    // 2. 处理添加笔记提交
    const handleSubmit = (e) => {
        e.preventDefault(); // 阻止表单默认提交刷新行为

        // 基础校验：笔记内容不能为空
        if (!text.trim()) {
            setError("Note or quote text cannot be empty");
            return;
        }

        // 触发父组件的添加回调，传递整理好的笔记对象
        onAddNote({
            text: text.trim(),
            // 如果用户输入了页码则使用输入的页码，否则回退使用传入的 currentPage
            page: page ? Number(page) : currentPage,
        });

        // 提交后重置表单和错误状态
        setText("");
        setPage("");
        setError("");
    };

    return (
        <Box
          style={{
            marginTop: "2rem",
          }}
        >
            {/* 区域标题 */}
            <Typography
              variant="h6"
              style={{
                marginBottom: "1rem",
              }}>
              Personal Notes & Quotes
            </Typography>

            {/* 新增笔记输入表单容器 */}
            <Paper
              style={{
                padding: "1rem",
                marginBottom: "1.5rem",
              }}
              variant="outlined">
                <Box
                    component="form"
                    onSubmit={handleSubmit}
                    style={{
                      display: "flex",
                      gap: "0.75rem",
                      flexWrap: "wrap",
                    }}
                >
                    {/* 笔记/金句文本输入框 */}
                    <TextField
                        style={{
                          flex: 1,
                          minWidth: "200px",
                        }} // 响应式布局：优先占据剩余宽度，最小 200px
                        size="small"
                        label="Write a note or quote..."
                        value={text}
                        onChange={(e) => setText(e.target.value)}
                        error={!!error}
                        helperText={error}
                    />

                    {/* 页码输入框（可选） */}
                    <TextField 
                      style={{ 
                        width: "100px" 
                      }} 
                      size="small" 
                      type="number" 
                      label="Page #" 
                      value={page} 
                      onChange={(e) => setPage(e.target.value)} 
                    />

                    {/* 提交按钮 */}
                    <Button type="submit" variant="contained" size="medium">
                        Add
                    </Button>
                </Box>
            </Paper>

            {/* 笔记列表区域：根据 notes 数组长度条件渲染 */}
            {notes.length === 0 ? (
                // 空状态提示
                <Typography color="textSecondary" variant="body2" style={{ fontStyle: "italic" }}>
                    No personal notes or quotes added for this book yet.
                </Typography>
            ) : (
                // 笔记列表展示
                <Paper variant="outlined">
                    <List disablePadding>
                        {notes.map((note, index) => (
                            <React.Fragment key={note.id}>
                                <ListItem
                                    // 列表项右侧悬浮操作：删除按钮
                                    secondaryAction={
                                        <IconButton edge="end" aria-label="delete" color="error" onClick={() => onDeleteNote(note.id)}>
                                            ✕
                                        </IconButton>
                                    }
                                >
                                    {/* 笔记内容与页码 */}
                                    <ListItemText
                                        primary={`"${note.text}"`} // 自动加上双引号格式化为摘录样式
                                        secondary={note.page ? `Page ${note.page}` : null} // 有页码时才显示页码
                                    />
                                </ListItem>

                                {/* 列表分割线：除最后一项外，每项下方渲染一条分割线 */}
                                {index < notes.length - 1 && <Divider />}
                            </React.Fragment>
                        ))}
                    </List>
                </Paper>
            )}
        </Box>
    );
};
