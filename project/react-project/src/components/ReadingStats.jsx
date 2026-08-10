import React from "react";
import { Grid, Paper, Typography, Box } from "@mui/material";

export const ReadingStats = ({ stats }) => {
    return (
        // 使用 Grid 网格容器包裹，间距 spacing 为 2，底部留出 2rem 边距
        <Grid
            container
            spacing={2}
            style={{
                marginBottom: "2rem",
            }}
        >
            {/* 1. 已读书本统计卡片（移动端 12 列/全宽，小屏以上 4 列/三分之一宽） */}
            <Grid item xs={12} sm={4}>
                {/* Paper 提供纸张卡片质感，左侧加入 4px 绿色 (success 色系) 边框作为视觉标识 */}
                <Paper
                    elevation={1}
                    style={{
                        padding: "1rem",
                        borderLeft: "4px solid #2e7d32",
                    }}
                >
                    {/* 指标名称 */}
                    <Typography variant="body2" color="textSecondary">
                        Books Finished
                    </Typography>
                    {/* 指标数值：大号加粗字体 */}
                    <Typography variant="h4" style={{ fontWeight: "bold" }}>
                        {stats.finishedCount}
                    </Typography>
                </Paper>
            </Grid>

            {/* 2. 已读总页数统计卡片 */}
            <Grid item xs={12} sm={4}>
                {/* 左侧加入 4px 蓝色 (info/primary 色系) 边框 */}
                <Paper
                    elevation={1}
                    style={{
                        padding: "1rem",
                        borderLeft: "4px solid #0288d1",
                    }}
                >
                    {/* 指标名称 */}
                    <Typography variant="body2" color="textSecondary">
                        Total Pages Read
                    </Typography>
                    {/* 指标数值 */}
                    <Typography variant="h4" style={{ fontWeight: "bold" }}>
                        {stats.totalPagesRead}
                    </Typography>
                </Paper>
            </Grid>

            {/* 3. 平均评分统计卡片 */}
            <Grid item xs={12} sm={4}>
                {/* 左侧加入 4px 橙色 (warning 色系) 边框 */}
                <Paper
                    elevation={1}
                    style={{
                        padding: "1rem",
                        borderLeft: "4px solid #ed6c02",
                    }}
                >
                    {/* 指标名称 */}
                    <Typography variant="body2" color="textSecondary">
                        Average Rating
                    </Typography>
                    {/* 数值与星星符号基线对齐展示 */}
                    <Box style={{ display: "flex", alignItems: "baseline", gap: "0.25rem" }}>
                        {/* 平均分数值 */}
                        <Typography variant="h4" style={{ fontWeight: "bold" }}>
                            {stats.avgRating}
                        </Typography>
                        {/* 星星图标/字符（使用 MUI 的 warning.main 主题颜色） */}
                        <Typography variant="h6" color="warning.main">
                            ★
                        </Typography>
                    </Box>
                </Paper>
            </Grid>
        </Grid>
    );
};
