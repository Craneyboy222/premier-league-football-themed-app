import Joi from 'joi';

export const userValidationSchema = Joi.object({
  username: Joi.string().max(50).required(),
  password: Joi.string().max(100).required(),
  email: Joi.string().email().required(),
  favorite_team: Joi.number().integer(),
});

export const commentValidationSchema = Joi.object({
  content: Joi.string().max(500).required(),
  news_id: Joi.number().integer().required(),
});