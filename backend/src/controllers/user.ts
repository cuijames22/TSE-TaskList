import { validationResult } from "express-validator";
import createHttpError from "http-errors";
import UserModel from "src/models/user";
import validationErrorParser from "src/util/validationErrorParser";

import type { RequestHandler } from "express";

export const getUser: RequestHandler = async (req, res, next) => {
  const { id } = req.params;

  try {
    const user = await UserModel.findById(id).populate("assignee");

    if (user === null) {
      throw createHttpError(404, "User not found.");
    }

    res.status(200).json(user.toObject());
  } catch (error) {
    next(error);
  }
};

type CreateUserBody = {
  name: string;
  profilePictureURL?: string;
};

export const createUser: RequestHandler = async (req, res, next) => {
  const errors = validationResult(req);
  const { name, profilePictureURL = null } = req.body as CreateUserBody;

  try {
    validationErrorParser(errors);

    const user = await UserModel.create({
      name,
      profilePictureURL,
    });

    res.status(201).json(user.toObject());
  } catch (error) {
    next(error);
  }
};
