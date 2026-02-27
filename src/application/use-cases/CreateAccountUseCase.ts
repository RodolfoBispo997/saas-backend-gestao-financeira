import { Account } from "../../domain/entities/Account";
import { AccountRepository } from "../../domain/repositories/AccountRepository";

export type CreateAccountInput = {
  userId: string;
};

export class CreateAccountUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(input: CreateAccountInput) {
    const account = Account.create(input.userId);

    await this.accountRepository.save(account);

    return {
      accountId: account.id,
    };
  }
}
