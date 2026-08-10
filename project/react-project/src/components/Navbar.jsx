import React from "react";
import { AppBar, Toolbar, Typography, Button, Container, Box } from "@mui/material";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import { Link as RouterLink } from "react-router-dom";

export const Navbar = () => {
    return (
        // 外层顶部导航条：静态定位(position="static")，使用主题主色(primary)，带小阴影(elevation={2})
        <AppBar position="static" color="primary" elevation={2}>
            {/* 限制内容最大宽度为大屏(lg)，并使其水平居中 */}
            <Container maxWidth="lg">
                {/* 工具栏容器：disableGutters 移除默认左右边距，两端对齐(justifyContent: space-between) */}
                <Toolbar 
                  disableGutters 
                  style={{ 
                    justifyContent: "space-between" 
                  }}
                >
                    {/* 左侧区域：包含图书图标和应用标题 */}
                    <Box 
                      style={{ 
                        display: "flex", 
                        alignItems: "center", 
                        gap: "0.5rem" 
                      }}
                    >
                        {/* 白色图书图标 */}
                        <MenuBookIcon 
                          style={{ 
                            color: "#fff" 
                          }} 
                        />

                        {/* 应用标题文字：通过 component={RouterLink} 渲染为链接，点击可跳转回首页 "/" */}
                        <Typography
                            variant="h6"
                            component={RouterLink}
                            to="/"
                            style={{
                                color: "#fff",
                                textDecoration: "none", // 移除下划线
                                fontWeight: 700, // 加粗字体
                                letterSpacing: ".1rem", // 增加字间距提升设计感
                            }}
                        >
                            My Bookshelf
                        </Typography>
                    </Box>

                    {/* 右侧区域：首页导航按钮，同样绑定 RouterLink 跳转到首页 "/" */}
                    <Button 
                      component={RouterLink} to="/" 
                      style={{ 
                        color: "#fff" 
                      }}
                    >
                        Home Shelf
                    </Button>
                </Toolbar>
            </Container>
        </AppBar>
    );
};
