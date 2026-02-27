import { Account } from "../../domain/entities/Account";
import { Transaction } from "../../domain/entities/Transaction";
import { AccountRepository } from "../../domain/repositories/AccountRepository";
import { prisma } from "../database/prisma/client";
import { TransactionType } from "../../domain/entities/Transaction";

export class PrismaAccountRepository implements AccountRepository {
  async findById(id: string): Promise<Account | null> {
    const accountData = await prisma.account.findUnique({
      where: { id },
      include: { transactions: true },
    });

    if (!accountData) return null;

    const transactions = accountData.transactions.map((t) =>
      Transaction.restore(
        t.id,
        t.accountId,
        t.amount,
        t.type as TransactionType,
      ),
    );

    return Account.restore(
      accountData.id,
      accountData.userId,
      accountData.balance,
      transactions,
    );
  }

  async save(account: Account): Promise<void> {
    // 1 Salva ou atualiza a conta
    await prisma.account.upsert({
      where: { id: account.id },
      update: {
        balance: account.getBalance(),
      },
      create: {
        id: account.id,
        userId: account.userId,
        balance: account.getBalance(),
      },
    });

    // 2 Remove todas as transações antigas da conta
    await prisma.transaction.deleteMany({
      where: { accountId: account.id },
    });

    // 3 Recria as transações com base no estado atual do Aggregate
    const transactions = account.getTransactions();

    if (transactions.length > 0) {
      await prisma.transaction.createMany({
        data: transactions.map((t) => ({
          id: t.id,
          accountId: t.accountId,
          amount: t.amount,
          type: t.type,
        })),
      });
    }
  }
}
