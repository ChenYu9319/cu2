import React from 'react';
import { Card, CardContent, CardActions, Typography, Button, Chip, Box, LinearProgress, Rating } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';

export const BookCard = ({ book, onDelete }) => {
  // 1. 计算逻辑：根据已读页数和总页数计算百分比（带有容错处理，防止除以 0 或 undefined 返回 NaN）
  const completionPercentage = Math.round((book.currentPage / book.totalPages) * 100) || 0;

  // 2. 辅助渲染函数：根据图书的状态（status）返回不同颜色的 Chip (标签)
  const getStatusChip = (status) => {
    switch (status) {
      case 'finished':
        return <Chip label="Finished" color="success" size="small" />; // 读完：绿色
      case 'reading':
        return <Chip label="Reading" color="info" size="small" />;     // 在读：蓝色
      default:
        return <Chip label="Want to Read" color="warning" size="small" />; // 想读：橙色/黄色
    }
  };

  return (
    // 外层卡片容器：设置固定高度为 100%，使用 Flexbox 垂直布局，让底部的操作按钮对齐
    <Card 
      style={{ 
        height: '100%', 
        display: 'flex', 
        flexDirection: 'column', 
        justifyContent: 'space-between' 
      }}
    >
      
      <CardContent>
        {/* 顶部标题与状态标签栏 */}
        <Box 
          style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'flex-start', 
            marginBottom: '0.5rem' 
          }}
        >
          {/* 书名 */}
          <Typography 
            variant="h6" 
            component="div" 
            style={{ 
              fontWeight: 600, 
              lineHeight: 1.3 
            }}
          >
            {book.title}
          </Typography>
          {/* 调用函数渲染状态标签 */}
          {getStatusChip(book.status)}
        </Box>

        {/* 作者信息 */}
        <Typography 
          variant="body2" 
          color="textSecondary" 
          style={{ 
            marginBottom: '0.75rem' 
          }}
        >
          by {book.author}
        </Typography>

        {/* 星级评分组件 (只读模式) */}
        <Box 
          style={{ 
            marginBottom: '1rem' 
            }}
          >
          <Rating 
            value={book.rating} readOnly size="small" />
        </Box>

        {/* 阅读进度展示区 */}
        <Box 
          style={{ 
            width: '100%', 
            marginTop: 'auto' 
          }}
        >
          {/* 页数与百分比文字说明 */}
          <Box 
            style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              marginBottom: '0.25rem' 
            }}
          >
            <Typography variant="caption" color="textSecondary">
              {book.currentPage} / {book.totalPages} pages
            </Typography>
            <Typography 
              variant="caption" 
              color="textSecondary" 
              style={{ 
                fontWeight: 'bold' 
              }}
              >
              {completionPercentage}%
            </Typography>
          </Box>
          
          {/* 进度条：已完成显示绿色，未完成显示主色 */}
          <LinearProgress
            variant="determinate"
            value={Math.min(100, completionPercentage)} // 最高限制为 100%
            color={book.status === 'finished' ? 'success' : 'primary'}
            style={{ 
              height: 8, 
              borderRadius: 4 
            }}
          />
        </Box>
      </CardContent>

      {/* 底部操作按钮区域 */}
      <CardActions 
        style={{ 
        justifyContent: 'space-between', 
        padding: '0.5rem 1rem 1rem' 
        }}
      >
        {/* 查看/编辑按钮：点击后通过 React Router 跳转至 `/book/:id` 页面 */}
        <Button
          size="small"
          component={RouterLink}
          to={`/book/${book.id}`}
          variant="outlined"
        >
          View / Edit
        </Button>
        
        {/* 删除按钮：点击时触发传递过来的 onDelete 回调并传入当前图书 ID */}
        <Button
          size="small"
          color="error"
          onClick={() => onDelete(book.id)}
        >
          Delete
        </Button>
      </CardActions>

    </Card>
  );
};