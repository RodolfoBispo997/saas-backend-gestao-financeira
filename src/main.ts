import { InMemoryAccountRepository } from "./infrastructure/repositories/InMemoryAccountRepository";
import { CreateAccountUseCase } from "./application/use-cases/CreateAccountUseCase";
import { CreateTransactionUseCase } from "./application/use-cases/CreateTransactionUseCase";
import { TransactionType } from "./domain/entities/Transaction";

async function main() {
  const repository = new InMemoryAccountRepository();

  const createAccount = new CreateAccountUseCase(repository);
  const createTransaction = new CreateTransactionUseCase(repository);

  const { accountId } = await createAccount.execute({
    userId: "user-1",
  });

  await createTransaction.execute({
    accountId,
    amount: 100,
    type: TransactionType.INCOME,
  });

  const result = await createTransaction.execute({
    accountId,
    amount: 50,
    type: TransactionType.EXPENSE,
  });

  console.log(result);
}

main();
