import { AccountRepository } from "../../domain/repositories/AccountRepository";
import { AppError } from "../errors/AppError";

export type GetAccountTransactionsOutput = {
  id: string;
  amount: number;
  type: string;
};

export class GetAccountTransactionsUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(accountId: string): Promise<GetAccountTransactionsOutput[]> {
    const account = await this.accountRepository.findById(accountId);

    if (!account) {
      throw new AppError("Conta não encontrada", 404);
    }

    return account.getTransactions().map((transaction) => ({
      id: transaction.id,
      amount: transaction.amount,
      type: transaction.type,
    }));
  }
}
