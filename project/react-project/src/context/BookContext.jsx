import React, { createContext, useContext, useState, useEffect } from "react";

const BookContext = createContext();

const DEFAULT_BOOKS = [
    {
        id: "1",
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        totalPages: 180,
        currentPage: 180,
        status: "finished", // 'want-to-read' | 'reading' | 'finished'
        rating: 5,
        notes: [{ 
          id: "n1", 
          page: 42, 
          text: "So we beat on, boats against the current, borne back ceaselessly into the past." 
        }],
        updatedAt: new Date().toISOString(),
    },
    {
        id: "2",
        title: "Atomic Habits",
        author: "James Clear",
        totalPages: 320,
        currentPage: 140,
        status: "reading",
        rating: 4,
        notes: [],
        updatedAt: new Date().toISOString(),
    },
];

const STORAGE_KEY = "mui_bookshelf_app_data_v1";

export const BookProvider = ({ children }) => {
    // 从 localStorage 安全读取数据，若损坏或不存在则使用默认数据
    const [books, setBooks] = useState(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : DEFAULT_BOOKS;
        } catch (error) {
            console.error("Failed to parse books from localStorage:", error);
            return DEFAULT_BOOKS;
        }
    });

    // 当 books 变化时写入 localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
        } catch (error) {
            console.error("Failed to save books to localStorage:", error);
        }
    }, [books]);

    // CRUD 操作：Create
    const addBook = (newBook) => {
        const createdBook = {
            ...newBook,
            id: Date.now().toString(),
            notes: [],
            updatedAt: new Date().toISOString(),
        };
        setBooks((prev) => [createdBook, ...prev]);
    };

    // CRUD 操作：Update
    const updateBook = (id, updatedFields) => {
        setBooks((prev) =>
            prev.map((book) => {
                if (book.id !== id) return book;

                let { status, currentPage, totalPages } = { ...book, ...updatedFields };

                // 边界规则：状态变更为 finished 时自动满页
                if (updatedFields.status === "finished") {
                    currentPage = totalPages;
                } else if (currentPage >= totalPages && totalPages > 0) {
                    status = "finished";
                }

                return {
                    ...book,
                    ...updatedFields,
                    status,
                    currentPage,
                    updatedAt: new Date().toISOString(),
                };
            }),
        );
    };

    // CRUD 操作：Delete
    const deleteBook = (id) => {
        setBooks((prev) => prev.filter((book) => book.id !== id));
    };

    // 个人笔记与引用操作 (Stretch 功能)
    const addNote = (bookId, note) => {
        setBooks((prev) =>
            prev.map((book) =>
                book.id === bookId
                    ? {
                          ...book,
                          notes: [...book.notes, { ...note, id: Date.now().toString() }],
                      }
                    : book,
            ),
        );
    };

    const deleteNote = (bookId, noteId) => {
        setBooks((prev) => prev.map((book) => (book.id === bookId ? { ...book, notes: book.notes.filter((n) => n.id !== noteId) } : book)));
    };

    return <BookContext.Provider value={{ books, addBook, updateBook, deleteBook, addNote, deleteNote }}>{children}</BookContext.Provider>;
};

export const useBooks = () => {
    const context = useContext(BookContext);
    if (!context) throw new Error("useBooks must be used within a BookProvider");
    return context;
};
