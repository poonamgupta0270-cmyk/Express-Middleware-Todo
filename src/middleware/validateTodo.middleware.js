const validateTodo = (req, res, next) => {
  const keys = Object.keys(req.body);

  // Only "title" allowed
  if (keys.length !== 1 || !keys.includes("title")) {
    return res.status(400).json({
      error: "Invalid request body. Only 'title' is allowed"
    });
  }

  if (!req.body.title) {
    return res.status(400).json({
      error: "Title is required"
    });
  }

  next();
};

export default validateTodo;
