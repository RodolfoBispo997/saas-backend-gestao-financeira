import { Request, Response, NextFunction } from "express";
import { AppError } from "../../../application/errors/AppError";
import { DomainError } from "../../../domain/errors/DomainError";

export function errorHandler(
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction,
) {
  console.log("VErificar", err);
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      message: err.message,
    });
  }

  if (err instanceof DomainError) {
    return res.status(400).json({
      message: err.message,
    });
  }

  return res.status(500).json({
    message: "Internal server error",
  });
}
