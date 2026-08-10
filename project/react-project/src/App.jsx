import React from 'react';
import { BrowserRouter, Routes, Route, Link as RouterLink } from 'react-router-dom';
import { CssBaseline, Container, Typography, Button, Box } from '@mui/material';
import { BookProvider } from './context/BookContext';
import { Navbar } from './components/Navbar';
import { BookshelfPage } from './pages/BookshelfPage';
import { BookDetailPage } from './pages/BookDetailPage';

export default function App() {
  return (
    <BookProvider>
      <CssBaseline />
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<BookshelfPage />} />
          <Route path="/book/:id" element={<BookDetailPage />} />
          <Route
            path="*"
            element={
              <Container style={{ textAlign: 'center', paddingTop: '4rem' }}>
                <Typography variant="h4" style={{ marginBottom: '1rem' }}>404 - Page Not Found</Typography>
                <Button component={RouterLink} to="/" variant="contained">
                  Back to Home Shelf
                </Button>
              </Container>
            }
          />
        </Routes>
      </BrowserRouter>
    </BookProvider>
  );
}