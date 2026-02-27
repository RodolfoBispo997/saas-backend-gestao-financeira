import { randomUUID } from "crypto";
import { User } from "./User";
import { Transaction, TransactionType } from "./Transaction";
import { InsufficientBalanceError } from "../errors/InsufficientBalanceError";
import { InvalidBalanceError } from "../errors/InvalidBalanceError";
import { TransactionOwnershipError } from "../errors/TransactionOwnershipError";
import { DuplicateTransactionError } from "../errors/DuplicateTransactionError";

export class Account {
  public readonly id: string;
  public readonly userId: string;
  private items: Transaction[] = [];
  private balance: number;

  private constructor(id: string, userId: string, balance: number) {
    if (balance < 0) {
      throw new InvalidBalanceError();
    }

    this.id = id;
    this.userId = userId;
    this.balance = balance;
  }

  static create(userId: string): Account {
    return new Account(randomUUID(), userId, 0);
  }

  static restore(
    id: string,
    userId: string,
    balance: number,
    transactions: Transaction[],
  ): Account {
    const account = new Account(id, userId, balance);
    account.items = transactions;
    return account;
  }

  applyTransaction(transaction: Transaction) {
    if (transaction.accountId !== this.id) {
      throw new TransactionOwnershipError();
    }

    if (this.items.some((t) => t.id === transaction.id)) {
      throw new DuplicateTransactionError();
    }

    if (transaction.type === TransactionType.EXPENSE) {
      if (this.balance < transaction.amount) {
        throw new InsufficientBalanceError();
      }
      this.balance -= transaction.amount;
    } else {
      this.balance += transaction.amount;
    }

    this.items.push(transaction);
  }

  getBalance(): number {
    return this.balance;
  }

  getTransactions(): Transaction[] {
    return [...this.items];
  }
}
