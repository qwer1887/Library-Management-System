import checkConnectDB from "./DB/connectionDB.js";
import cors from "cors";
import morgan from "morgan";
import helmet from "helmet";
import userRouter from "./modules/user/user.controller.js";
import { globalErrorHandling } from "./middleware/globalErrorHandling.js";
import validation from "./middleware/validation.js";
import bookRouter from "./modules/user/book/book.controller.js";
import transactionRouter from "./modules/user/book/transaction/transation.controller.js";
const bootstrap = async (app, express) => {
  try {
    app.use(cors());
    app.use(morgan("dev"));
    app.use(helmet());
    app.use(express.json());
    app.get("/", (req, res) => res.send("Hello World!"));

    await checkConnectDB();

    console.log("Adding user routes...");
    app.use("/users", userRouter);

    console.log("Adding book routes...");
    app.use("/books", bookRouter);

    console.log("Adding transaction routes...");
    app.use("/transactions", transactionRouter);

    app.all("*", (req, res, next) => {
      const error = new Error(`Route not found: ${req.originalUrl}`);
      error.status = 404;
      next(error);
    });
    app.use(globalErrorHandling);

    console.log("Bootstrap completed successfully");
  } catch (error) {
    console.error("Bootstrap error:", error);
    throw error;
  }
};
export default bootstrap;
