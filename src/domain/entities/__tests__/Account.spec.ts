import { Account } from "../Account";
import { Transaction, TransactionType } from "../Transaction";

describe("Conta aggregate", () => {
  test("Should increase balance when transaction is INCOME", () => {
    const account = new Account("user-1");

    const transaction = new Transaction(
      account.id,
      100,
      TransactionType.INCOME,
    );

    account.applyTransaction(transaction);

    expect(account.getBalance()).toBe(100);
  });

  it("Should descrease balance when transaction is EXPENSE", () => {
    const account = new Account("user-1", 100);

    const transaction = new Transaction(
      account.id,
      50,
      TransactionType.EXPENSE,
    );
    account.applyTransaction(transaction);
    expect(account.getBalance()).toBe(50);
  });

  it("should not allow expense greater than balance", () => {
    const account = new Account("user-1", 50);

    const transaction = new Transaction(
      account.id,
      100,
      TransactionType.EXPENSE,
    );

    expect(() => {
      account.applyTransaction(transaction);
    }).toThrow("Valor insuficiente");
  });
});
