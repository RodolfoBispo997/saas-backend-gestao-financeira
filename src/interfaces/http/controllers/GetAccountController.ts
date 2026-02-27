import { Request, Response } from "express";
import { GetAccountUseCase } from "../../../application/use-cases/GetAccountUseCase";
import { AppError } from "../../../application/errors/AppError";

export interface GetAccountParams {
  id: string;
}

export class GetAccountController {
  constructor(private getAccountUseCase: GetAccountUseCase) {}

  async handle(req: Request<GetAccountParams>, res: Response) {
    const { id } = req.params;

    if (!id) {
      throw new AppError("ID é obrigatório", 400);
    }

    const account = await this.getAccountUseCase.execute(id);

    return res.status(200).json(account);
  }
}
