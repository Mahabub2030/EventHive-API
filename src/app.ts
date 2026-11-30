import express from "express";
import cors from "cors";
import ErrorHandler from "./middleware/ErrorHandler";
import authRouter from "./modules/auth/auth.route";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  console.log("hello world");
});
app.use("/api/v1/auth", authRouter);

app.use((req, res, next) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  error.statusCode = 404;
  next(error);
});

app.use(ErrorHandler);
export default app;
