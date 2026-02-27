import { TransactionType } from "../../domain/entities/Transaction";

import { Transaction } from "../../domain/entities/Transaction";
import { AccountRepository } from "../../domain/repositories/AccountRepository";
import { AppError } from "../errors/AppError";

export type CreateTransactionInput = {
  accountId: string;
  amount: number;
  type: TransactionType;
};

export class CreateTransactionUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(input: CreateTransactionInput) {
    const account = await this.accountRepository.findById(input.accountId);

    if (!account) {
      throw new AppError("Conta não encontrada", 404);
    }

    const transaction = new Transaction(account.id, input.amount, input.type);

    account.applyTransaction(transaction);

    await this.accountRepository.save(account);

    return {
      balance: account.getBalance(),
    };
  }
}
