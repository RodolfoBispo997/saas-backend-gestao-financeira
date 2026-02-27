import { Request, Response } from "express";
import { GetAccountTransactionsUseCase } from "../../../application/use-cases/GetAccountTransactionsUseCase";

interface Params {
  id: string;
}

export class GetAccountTransactionsController {
  constructor(
    private getAccountTransactionsUseCase: GetAccountTransactionsUseCase,
  ) {}

  async handle(req: Request<Params>, res: Response) {
    const { id } = req.params;

    const transactions = await this.getAccountTransactionsUseCase.execute(id);

    return res.status(200).json(transactions);
  }
}
