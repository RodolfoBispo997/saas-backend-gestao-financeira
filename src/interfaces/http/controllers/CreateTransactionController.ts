import { Request, Response } from "express";
import { CreateTransactionUseCase } from "../../../application/use-cases/CreateTransactionUseCase";
import { TransactionType } from "../../../domain/entities/Transaction";
import { AppError } from "../../../application/errors/AppError";

export type createTransactionInput = {
  accountId: string;
  amount: number;
  type: TransactionType;
};

export class CreateTransactionController {
  constructor(private createTransactionUsecase: CreateTransactionUseCase) {}

  async handle(req: Request, res: Response) {
    const { accountId, amount, type } = req.body;

    if (!accountId || typeof accountId !== "string") {
      throw new AppError("accountId é obrigatório", 400);
    }

    if (typeof amount !== "number" || amount <= 0) {
      throw new AppError("amount deve ser maior que zero", 400);
    }

    if (!["INCOME", "EXPENSE"].includes(type)) {
      throw new AppError("type inválido", 400);
    }

    const result = await this.createTransactionUsecase.execute({
      accountId,
      amount,
      type: type as TransactionType,
    });

    return res.status(201).json(result);
  }
}
