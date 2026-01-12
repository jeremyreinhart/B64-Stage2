import rateLimit from "express-rate-limit";

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  message: "Terlalu banyak request coba beberapa saat lagi",
});

export default limiter;
