import React, { useState } from "react";
import { TextField, Button, Select, MenuItem, FormControl, InputLabel, Box, Rating, Typography, FormHelperText, Grid } from "@mui/material";

export const BookForm = ({ initialData = {}, onSubmit, onCancel, submitLabel = "Save Book" }) => {
    // 1. 初始化表单状态（如果传入了 initialData 则使用初始值，否则使用默认值）
    const [title, setTitle] = useState(initialData.title || "");
    const [author, setAuthor] = useState(initialData.author || "");
    const [totalPages, setTotalPages] = useState(initialData.totalPages || 100);
    const [currentPage, setCurrentPage] = useState(initialData.currentPage || 0);
    const [status, setStatus] = useState(initialData.status || "want-to-read");
    const [rating, setRating] = useState(initialData.rating || 3);

    // 2. 校验错误状态（存储字段与错误信息的映射，如 { title: 'Title is required' }）
    const [errors, setErrors] = useState({});

    // 3. 表单校验函数
    const validate = () => {
        const errs = {};
        // 校验必填项：书名与作者不能为空（去除首尾空格后）
        if (!title.trim()) errs.title = "Title is required";
        if (!author.trim()) errs.author = "Author is required";

        const parsedTotal = Number(totalPages);
        const parsedCurrent = Number(currentPage);

        // 校验总页数：必须是大于 0 的有效数字
        if (isNaN(parsedTotal) || parsedTotal <= 0) {
            errs.totalPages = "Total pages must be greater than 0";
        }
        // 校验当前页数：不能为负数，且不能超过总页数
        if (isNaN(parsedCurrent) || parsedCurrent < 0) {
            errs.currentPage = "Current page cannot be negative";
        } else if (parsedCurrent > parsedTotal) {
            errs.currentPage = "Current page cannot exceed total pages";
        }

        setErrors(errs);
        // 如果 errs 对象没有任何 key，说明校验全部通过
        return Object.keys(errs).length === 0;
    };

    // 4. 表单提交处理
    const handleSubmit = (e) => {
        e.preventDefault(); // 阻止原生表单默认的刷新页面行为
        if (!validate()) return; // 校验失败直接中断提交

        let finalCurrentPage = Number(currentPage);
        let finalStatus = status;

        // 业务逻辑优化：如果选择“已读完”，自动将当前页码强制修正为总页码
        if (finalStatus === "finished") {
            finalCurrentPage = Number(totalPages);
        }

        // 格式化输出数据（去除多余空格、将数值字符串强制转换为 Number 类型）
        onSubmit({
            title: title.trim(),
            author: author.trim(),
            totalPages: Number(totalPages),
            currentPage: finalCurrentPage,
            status: finalStatus,
            rating: Number(rating),
        });
    };

    return (
        // 使用 MUI Box 作为 form 容器，绑定 onSubmit 事件
        <Box 
          component="form" 
          onSubmit={handleSubmit} 
          style={{ 
            marginTop: "1rem" 
            }}
          >
            {/* 网格系统控制两列/单列排版 */}
            <Grid container spacing={2}>
                {/* 书名输入框（独占一排 12 列） */}
                <Grid item xs={12}>
                    <TextField
                        fullWidth
                        label="Book Title *"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        error={!!errors.title} // 转换为 boolean，用于高亮红框
                        helperText={errors.title} // 显示错误提示文字
                    />
                </Grid>

                {/* 作者输入框（独占一排 12 列） */}
                <Grid item xs={12}>
                    <TextField 
                      fullWidth 
                      label="Author *" 
                      value={author} 
                      onChange={(e) => setAuthor(e.target.value)} 
                      error={!!errors.author} 
                      helperText={errors.author} 
                    />
                </Grid>

                {/* 总页数输入框（并排占据 6 列，即半宽） */}
                <Grid item xs={6}>
                    <TextField 
                      fullWidth 
                      type="number" 
                      label="Total Pages" 
                      value={totalPages} 
                      onChange={(e) => setTotalPages(e.target.value)} 
                      error={!!errors.totalPages} 
                      helperText={errors.totalPages} 
                    />
                </Grid>

                {/* 当前页数输入框（并排占据 6 列，即半宽） */}
                <Grid item xs={6}>
                    <TextField 
                      fullWidth 
                      type="number" 
                      label="Current Page" 
                      value={currentPage} 
                      onChange={(e) => setCurrentPage(e.target.value)} 
                      error={!!errors.currentPage} 
                      helperText={errors.currentPage} 
                    />
                </Grid>

                {/* 阅读状态下拉菜单 */}
                <Grid item xs={12}>
                    <FormControl fullWidth>
                        <InputLabel>Reading Status</InputLabel>
                        <Select 
                          value={status} 
                          label="Reading Status" 
                          onChange={(e) => setStatus(e.target.value)}
                        >
                            <MenuItem value="want-to-read">Want to Read</MenuItem>
                            <MenuItem value="reading">Reading</MenuItem>
                            <MenuItem value="finished">Finished</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>

                {/* 评分控制（星级选择） */}
                <Grid item xs={12}>
                    <Box 
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "1rem" 
                        }}
                      >
                        <Typography component="legend">Rating:</Typography>
                        <Rating
                            name="book-rating"
                            value={Number(rating)}
                            onChange={(event, newValue) => {
                                // 防止点选同一个星级时重置为 null
                                if (newValue) setRating(newValue);
                            }}
                        />
                    </Box>
                </Grid>
            </Grid>

            {/* 底部按钮操作栏：取消与提交 */}
            <Box 
              style={{ 
                display: "flex", 
                gap: "1rem", 
                marginTop: "1.5rem", 
                justifyContent: "flex-end" 
                }}
              >
                {/* 如果传入了 onCancel 函数才渲染取消按钮 */}
                {onCancel && (
                    <Button variant="outlined" color="inherit" onClick={onCancel}>
                        Cancel
                    </Button>
                )}
                <Button type="submit" variant="contained" color="primary">
                    {submitLabel}
                </Button>
            </Box>
        </Box>
    );
};
