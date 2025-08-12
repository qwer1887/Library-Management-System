import { Router } from "express";
import * as TC from "./transaction.service.js";
import validation from "../../../../middleware/validation.js";
import authentication from "../../../../middleware/authentication.js";
import * as TV from "./transaction.validation.js";
const transactionRouter = Router();
transactionRouter.post(
  "/borrow",
  authentication,
  validation(TV.borrowBookSchema),
  TC.borrowBook
);
transactionRouter.put(
  "/return/:id",
  authentication,
  validation(TV.returnBookSchema),
  TC.returnBook
);
transactionRouter.get("/user", authentication, TC.getUserTransactions);
export default transactionRouter;
