// Example RESTful API for managing books
import express, { Express, Request, Response } from 'express';

interface Book {
  id: number;
  title: string;
  author: string;
}

const app: Express = express();
app.use(express.json()); // Middleware to parse JSON bodies

const books: Book[] = []; // In-memory store for books

// POST /books to add a new book
app.post('/books', (req: Request, res: Response) => {
  const book: Book = req.body;
  books.push(book);
  res.status(201).send(book); // Respond with the created book
});

// GET /books to get all books
app.get('/books', (req: Request, res: Response) => {
  res.send(books); // Respond with all books
});

app.listen(3000, () => {
  console.log('Server started on http://localhost:3000');
});