import { Request, Response } from "express";
import { CreateAccountUseCase } from "../../../application/use-cases/CreateAccountUseCase";
import { AppError } from "../../../application/errors/AppError";

export class CreateAccountController {
  constructor(private createAccountUseCase: CreateAccountUseCase) {}

  async handle(req: Request, res: Response) {
    const { userId } = req.body;

    if (!userId || typeof userId !== "string") {
      throw new AppError("userId é obrigatório", 400);
    }

    const result = await this.createAccountUseCase.execute({
      userId,
    });

    return res.status(201).json(result);
  }
}
