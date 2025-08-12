import Joi from "joi";

export const borrowBookSchema = {
  body: Joi.object({
    userId: Joi.string().required(),
    bookId: Joi.string().required(),
  }),
};

export const returnBookSchema = {
  params: Joi.object({
    id: Joi.string().required(),
  }),
};
