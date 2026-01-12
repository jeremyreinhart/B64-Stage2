import cors from "cors";

export const corsMiddleware = cors({
  origin: "http://localhost:4000",
  optionsSuccessStatus: 200,
});
