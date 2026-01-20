let requestCount = 0;
let startTime = Date.now();

const rateLimiter = (req, res, next) => {
  const currentTime = Date.now();

  // Reset after 1 minute
  if (currentTime - startTime > 60000) {
    requestCount = 0;
    startTime = currentTime;
  }

  requestCount++;

  if (requestCount > 15) {
    return res.status(429).json({
      error: "Too many requests, please try again later"
    });
  }

  next();
};

export default rateLimiter;
