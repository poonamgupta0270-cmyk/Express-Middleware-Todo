import express from "express";
import todosRouter from "./routes/todos.routes.js";
import loggerMiddleware from "./middleware/logger.middleware.js";

const app = express();
const PORT = 3000;

// JSON middleware
app.use(express.json());

// APP-LEVEL MIDDLEWARE
app.use(loggerMiddleware);

// Router
app.use("/todos", todosRouter);

// Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
