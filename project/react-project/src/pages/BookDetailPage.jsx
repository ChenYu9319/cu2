import React, { useState } from "react";
import { useParams, useNavigate, Link as RouterLink } from "react-router-dom";
import { Container, Typography, Box, Button, Paper, Slider, Rating, Divider, Chip } from "@mui/material";
import { useBooks } from "../context/BookContext";
import { BookForm } from "../components/BookForm";
import { PersonalNotes } from "../components/PersonalNotes";

export const BookDetailPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { books, updateBook, deleteBook, addNote, deleteNote } = useBooks();

    const [isEditing, setIsEditing] = useState(false);

    const book = books.find((b) => b.id === id);

    if (!book) {
        return (
            <Container maxWidth="md" style={{ paddingTop: "3rem", textAlign: "center" }}>
                <Typography variant="h5" style={{ marginBottom: "1rem" }}>
                    Book Not Found
                </Typography>
                <Button component={RouterLink} to="/" variant="contained">
                    Back to Bookshelf
                </Button>
            </Container>
        );
    }

    const completionPercentage = Math.round((book.currentPage / book.totalPages) * 100) || 0;

    const handleSliderChange = (event, newValue) => {
        updateBook(book.id, { currentPage: newValue });
    };

    return (
        <Container maxWidth="md" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
            <Button component={RouterLink} to="/" style={{ marginBottom: "1.5rem" }}>
                ← Back to Shelf
            </Button>

            {isEditing ? (
                <Paper style={{ padding: "2rem" }}>
                    <Typography variant="h5" style={{ fontWeight: 600 }}>
                        Edit Book Info
                    </Typography>
                    <BookForm
                        initialData={book}
                        submitLabel="Update Book"
                        onSubmit={(data) => {
                            updateBook(book.id, data);
                            setIsEditing(false);
                        }}
                        onCancel={() => setIsEditing(false)}
                    />
                </Paper>
            ) : (
                <Paper style={{ padding: "2rem" }}>
                    <Box style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                        <Box>
                            <Typography variant="h4" style={{ fontWeight: 700 }}>
                                {book.title}
                            </Typography>
                            <Typography variant="h6" color="textSecondary" style={{ marginTop: "0.25rem" }}>
                                by {book.author}
                            </Typography>
                        </Box>
                        <Chip label={book.status.toUpperCase()} color={book.status === "finished" ? "success" : book.status === "reading" ? "info" : "warning"} />
                    </Box>

                    <Box style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginTop: "1rem" }}>
                        <Rating value={book.rating} readOnly />
                        <Typography variant="body2" color="textSecondary">
                            ({book.rating} / 5 stars)
                        </Typography>
                    </Box>

                    {/* 可拖动的进度更新滑块 */}
                    <Paper variant="outlined" style={{ padding: "1.5rem", marginTop: "1.5rem", backgroundColor: "#fafafa" }}>
                        <Typography variant="subtitle1" style={{ fontWeight: 600, marginBottom: "0.5rem" }}>
                            Update Progress
                        </Typography>
                        <Slider value={book.currentPage} min={0} max={book.totalPages} onChange={handleSliderChange} valueLabelDisplay="auto" />
                        <Typography variant="body2" color="textSecondary">
                            {book.currentPage} of {book.totalPages} pages read ({completionPercentage}%)
                        </Typography>
                    </Paper>

                    {/* 编辑删除按钮 */}
                    <Box style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                        <Button variant="outlined" onClick={() => setIsEditing(true)}>
                            Edit Info
                        </Button>
                        <Button
                            variant="outlined"
                            color="error"
                            onClick={() => {
                                deleteBook(book.id);
                                navigate("/");
                            }}
                        >
                            Delete Book
                        </Button>
                    </Box>

                    <Divider style={{ margin: "2rem 0" }} />

                    {/* 个人笔记管理 */}
                    <PersonalNotes notes={book.notes} onAddNote={(note) => addNote(book.id, note)} onDeleteNote={(noteId) => deleteNote(book.id, noteId)} currentPage={book.currentPage} />
                </Paper>
            )}
        </Container>
    );
};
