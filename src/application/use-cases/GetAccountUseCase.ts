import { AccountRepository } from "../../domain/repositories/AccountRepository";
import { AppError } from "../errors/AppError";

export type GetAccountUseCaseOutPut = {
  id: string;
  userId: string;
  balance: number;
};

export class GetAccountUseCase {
  constructor(private accountRepository: AccountRepository) {}

  async execute(id: string): Promise<GetAccountUseCaseOutPut> {
    const account = await this.accountRepository.findById(id);

    if (!account) {
      throw new AppError("Conta não encontrada", 404);
    }

    return {
      id: account.id,
      userId: account.userId,
      balance: account.getBalance(),
    };
  }
}
