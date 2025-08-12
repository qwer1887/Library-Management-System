import Joi from "joi";

export const createBookSchema = {
  body: Joi.object({
    title: Joi.string().required(),
    author: Joi.string().required(),
    publishedYear: Joi.number().integer().required(),
    availableCopies: Joi.number().integer().min(0).required(),
  }),
};
export const updateBookSchema = {
  body: Joi.object({
    title: Joi.string().min(3).max(100),
    author: Joi.string().min(3).max(100),
    publishedYear: Joi.number().integer().min(0),
    availableCopies: Joi.number().integer().min(0),
  }),
  params: Joi.object({
    id: Joi.string().required(),
  }),
};

export const deleteBookSchema = {
  params: Joi.object({
    id: Joi.string().required(),
  }),
};
