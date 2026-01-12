import Joi from "joi";

export const registerSchemaUser = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
});

export const loginSchemaUser = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});
