import { Router } from "express";

const bookRouter = Router();
bookRouter.get("/test", (req, res) => {
  res.json({ message: "Book test route working" });
});

export default bookRouter;
