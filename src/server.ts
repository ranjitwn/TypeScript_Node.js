import express, { Express, Request, Response } from 'express';

const app: Express = express(); // Create an instance of an Express application
const port: number = 3000; // Define the port number

// Add JSON body parsing middleware
app.use(express.json());

// Logging Middleware
app.use((req: Request, res: Response, next: Function) => {
  console.log(`Request received: ${req.method} ${req.path}`);
  next(); // Call the next middleware in the stack
});

// User Interface
interface User {
  id: number;
  name: string;
}

// In-memory user store
const users: User[] = [];

// POST /users to create a new user
app.post('/users', (req: Request, res: Response) => {
  const user: User = req.body;
  users.push(user);
  res.status(201).send(user); // Send the created user
});

// GET /users to retrieve all users
app.get('/users', (req: Request, res: Response) => {
  res.send(users); // Send all users
});

// Define a GET route on the root ('/')
app.get('/', (req: Request, res: Response) => {
  res.send('Hello from TypeScript and Express!'); // Send a response
});

// Error handling middleware
app.use((err: Error, req: Request, res: Response, next: Function) => {
  console.error(err.stack); // Log the error stack
  res.status(500).send('Something broke!'); // Send a 500 error response
});

// Start the Express server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`); // Log the server start
});