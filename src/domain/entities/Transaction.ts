import { randomUUID } from "crypto";
import { Account } from "./Account";
import { InvalidTransaction } from "../errors/InvalidTransaction";

export enum TransactionType {
  INCOME = "INCOME",
  EXPENSE = "EXPENSE",
}

export class Transaction {
  public readonly id: string;
  public readonly accountId: string;
  public readonly amount: number;
  public readonly type: TransactionType;

  constructor(accountId: string, amount: number, type: TransactionType) {
    if (!accountId) {
      throw new InvalidTransaction("ID necessário");
    }

    if (amount <= 0) {
      throw new InvalidTransaction("Digite um valor maior que zero");
    }

    this.id = randomUUID();
    this.accountId = accountId;
    this.amount = amount;
    this.type = type;
  }

  static restore(
    id: string,
    accountId: string,
    amount: number,
    type: TransactionType,
  ): Transaction {
    const transaction = new Transaction(accountId, amount, type);
    (transaction as any).id = id;
    return transaction;
  }
}
