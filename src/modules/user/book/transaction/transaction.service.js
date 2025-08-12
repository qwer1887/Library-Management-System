import transactionModel from "../../../../DB/models/transaction.model.js";
import bookModel from "../../../../DB/models/book.model.js";
//===========borrowBook==========
export const borrowBook = async (req, res, next) => {
  const { userId, bookId } = req.body;
  if (!userId || !bookId) {
    throw new Error("userId and bookId are required", { cause: 400 });
  }
  const book = await bookModel.findById(bookId);
  if (!book) {
    throw new Error("Book not found", { cause: 400 });
  }
  if (book.availableCopies < 1) {
    throw new Error("No copies available for borrowing", { cause: 400 });
  }

  const transaction = await transactionModel.create({
    userId,
    bookId,
    status: "borrowed",
    borrowDate: new Date(),
  });

  book.availableCopies -= 1;
  await book.save();

  res.status(201).json({
    message: "Book borrowed successfully",
    transaction,
  });
};
//=============returnBook =======
export const returnBook = async (req, res, next) => {
  const { id } = req.params;
  const transaction = await transactionModel.findById(id);
  if (!transaction) {
    throw new Error("Transaction not found", { cause: 400 });
  }

  if (transaction.status === "returned") {
    throw new Error("Book already returned", { cause: 400 });
  }

  transaction.status = "returned";
  transaction.returnDate = new Date();
  await transaction.save();

  const book = await bookModel.findById(transaction.bookId);
  if (book) {
    book.availableCopies += 1;
    await book.save();
  }

  res.status(200).json({
    message: "Book returned successfully",
    transaction,
  });
};
//===========getUserTransactions====
export const getUserTransactions = async (req, res, next) => {
  const transactions = await transactionModel
    .find({ userId: req.user._id })
    .populate("bookId", "title author publishedYear");

  res.status(200).json({
    message: "User transactions retrieved successfully",
    transactions,
  });
};
