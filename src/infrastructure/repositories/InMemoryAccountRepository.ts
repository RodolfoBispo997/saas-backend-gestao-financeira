import { Account } from "../../domain/entities/Account";
import { AccountRepository } from "../../domain/repositories/AccountRepository";

export class InMemoryAccountRepository implements AccountRepository {
  private items: Account[] = [];

  async findById(id: string): Promise<Account | null> {
    const account = this.items.find((acc) => acc.id === id);
    return account ?? null;
  }

  async save(account: Account): Promise<void> {
    const index = this.items.findIndex((acc) => acc.id === account.id);

    if (index === -1) {
      this.items.push(account);
    } else {
      this.items[index] = account;
    }
  }
}
