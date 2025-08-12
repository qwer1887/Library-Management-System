import bookModel from "../../../DB/models/book.model.js";
//=========add book========
export const addBook = async (req, res, next) => {
  const addNewBook = await bookModel.create(req.body);
  res.status(201).json({ message: "Book added successfully", book: addNewBook });
};
//===========getAllBooks======
export const getAllBooks = async (req, res, next) => {
  const { sortBy } = req.query;
  let sortOptions = {};
  if (sortBy === "title") {
    sortOptions.title = 1;
  } else if (sortBy === "publishedYear") {
    sortOptions.publishedYear = 1;
  }
  const books = await bookModel.find().sort(sortOptions);

  res.status(200).json({
    message: "Books retrieved successfully",
    count: books.length,
    books,
  });
};
//=========updateBook========
export const updateBook = async (req, res, next) => {
  const updatedBook = await bookModel.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  );

  if (!updatedBook) {
    throw new Error("book not found", { cause: 400 });
  }

  res.status(200).json({
    message: "Book updated successfully",
    book: updatedBook,
  });
};
//==========delete book======
export const deleteBook = async (req, res, next) => {
  const deletedBook = await bookModel.findByIdAndDelete(req.params.id);
  if (!deletedBook) {
    throw new Error("book  not found");
  }
  res.status(200).json({
    message: "Book deleted successfully",
    book: deletedBook,
  });
};
