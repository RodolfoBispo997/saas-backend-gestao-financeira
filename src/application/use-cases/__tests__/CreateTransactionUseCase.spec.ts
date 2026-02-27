import { CreateTransactionUseCase } from "../CreateTransactionUseCase";
import { TransactionType } from "../../../domain/entities/Transaction";
import { Account } from "../../../domain/entities/Account";

describe("CreateTransactionUseCase", () => {
  it("should create transaction and update balance", async () => {
    const account = new Account("user-1", 100);

    const fakeRepository = {
      findById: jest.fn().mockResolvedValue(account),
      save: jest.fn().mockResolvedValue(undefined),
    };

    const useCase = new CreateTransactionUseCase(fakeRepository as any);

    const result = await useCase.execute({
      accountId: account.id,
      amount: 50,
      type: TransactionType.EXPENSE,
    });

    expect(result.balance).toBe(50);
    expect(fakeRepository.findById).toHaveBeenCalled();
    expect(fakeRepository.save).toHaveBeenCalledWith(account);
  });

  it("should throw error if account does not exist", async () => {
    const fakeRepository = {
      findById: jest.fn().mockResolvedValue(null),
      save: jest.fn(),
    };

    const useCase = new CreateTransactionUseCase(fakeRepository as any);

    await expect(
      useCase.execute({
        accountId: "invalid-id",
        amount: 50,
        type: TransactionType.EXPENSE,
      }),
    ).rejects.toThrow("Conta não encontrada");
  });
});
