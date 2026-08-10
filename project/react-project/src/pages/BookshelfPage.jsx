import React, { useState, useMemo } from "react";
import { Container, Typography, Button, Box, Grid, TextField, FormControl, InputLabel, Select, MenuItem, Dialog, DialogTitle, DialogContent } from "@mui/material";
import { useBooks } from "../context/BookContext";
import { BookCard } from "../components/BookCard";
import { BookForm } from "../components/BookForm";
import { ReadingStats } from "../components/ReadingStats";

export const BookshelfPage = () => {
    const { books, addBook, deleteBook } = useBooks();
    const [openModal, setOpenModal] = useState(false);

    // 筛选与排序状态 (Secondary 功能)
    const [statusFilter, setStatusFilter] = useState("all");
    const [searchQuery, setSearchQuery] = useState("");
    const [sortBy, setSortBy] = useState("title");

    // 计算衍生数据：统计指标 (Stretch 功能)
    const stats = useMemo(() => {
        const finishedBooks = books.filter((b) => b.status === "finished");
        const totalPagesRead = books.reduce((acc, b) => acc + (b.currentPage || 0), 0);
        const ratedBooks = books.filter((b) => b.rating > 0);
        const avgRating = ratedBooks.length ? (ratedBooks.reduce((acc, b) => acc + b.rating, 0) / ratedBooks.length).toFixed(1) : "N/A";

        return {
            finishedCount: finishedBooks.length,
            totalPagesRead,
            avgRating,
        };
    }, [books]);

    // 过滤与排序后的数据
    const filteredAndSortedBooks = useMemo(() => {
        return books
            .filter((book) => {
                const matchesStatus = statusFilter === "all" || book.status === statusFilter;
                const matchesQuery = book.title.toLowerCase().includes(searchQuery.toLowerCase()) || book.author.toLowerCase().includes(searchQuery.toLowerCase());
                return matchesStatus && matchesQuery;
            })
            .sort((a, b) => {
                if (sortBy === "title") return a.title.localeCompare(b.title);
                if (sortBy === "author") return a.author.localeCompare(b.author);
                if (sortBy === "rating") return b.rating - a.rating;
                if (sortBy === "progress") {
                    const progA = a.currentPage / a.totalPages || 0;
                    const progB = b.currentPage / b.totalPages || 0;
                    return progB - progA;
                }
                return 0;
            });
    }, [books, statusFilter, searchQuery, sortBy]);

    return (
        <Container maxWidth="lg" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
            {/* 头部标题与添加按钮 */}
            <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }}>
                <Typography variant="h4" component="h1" style={{ fontWeight: 700 }}>
                    My Bookshelf
                </Typography>
                <Button variant="contained" color="primary" onClick={() => setOpenModal(true)}>
                    + Add Book
                </Button>
            </Box>

            {/* 统计模块 */}
            <ReadingStats stats={stats} />

            {/* 筛选与搜索控制工具栏 */}
            <Box style={{ display: "flex", gap: "1rem", marginBottom: "2rem", flexWrap: "wrap" }}>
                <TextField label="Search by title or author" variant="outlined" size="small" style={{ flex: 1, minWidth: "200px" }} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />

                <FormControl size="small" style={{ minWidth: "160px" }}>
                    <InputLabel>Filter Status</InputLabel>
                    <Select value={statusFilter} label="Filter Status" onChange={(e) => setStatusFilter(e.target.value)}>
                        <MenuItem value="all">All Statuses</MenuItem>
                        <MenuItem value="want-to-read">Want to Read</MenuItem>
                        <MenuItem value="reading">Reading</MenuItem>
                        <MenuItem value="finished">Finished</MenuItem>
                    </Select>
                </FormControl>

                <FormControl size="small" style={{ minWidth: "160px" }}>
                    <InputLabel>Sort By</InputLabel>
                    <Select value={sortBy} label="Sort By" onChange={(e) => setSortBy(e.target.value)}>
                        <MenuItem value="title">Title</MenuItem>
                        <MenuItem value="author">Author</MenuItem>
                        <MenuItem value="rating">Rating</MenuItem>
                        <MenuItem value="progress">Reading Progress</MenuItem>
                    </Select>
                </FormControl>
            </Box>

            {/* 空状态展示 */}
            {filteredAndSortedBooks.length === 0 ? (
                <Box style={{ textAlign: "center", padding: "4rem 0", color: "#777" }}>
                    <Typography variant="h6">No books found.</Typography>
                    <Typography variant="body2">Try adjusting your filters or add a new book to get started!</Typography>
                </Box>
            ) : (
                /* 书籍列表卡片网格 */
                <Grid container spacing={3}>
                    {filteredAndSortedBooks.map((book) => (
                        <Grid item key={book.id} xs={12} sm={6} md={4}>
                            <BookCard book={book} onDelete={deleteBook} />
                        </Grid>
                    ))}
                </Grid>
            )}

            {/* MUI Dialog 弹窗表单 */}
            <Dialog open={openModal} onClose={() => setOpenModal(false)} maxWidth="sm" fullWidth>
                <DialogTitle>Add New Book to Shelf</DialogTitle>
                <DialogContent>
                    <BookForm
                        onSubmit={(data) => {
                            addBook(data);
                            setOpenModal(false);
                        }}
                        onCancel={() => setOpenModal(false)}
                    />
                </DialogContent>
            </Dialog>
        </Container>
    );
};
