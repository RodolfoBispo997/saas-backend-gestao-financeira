import express from "express";

import { InMemoryAccountRepository } from "../../infrastructure/repositories/InMemoryAccountRepository";
import { CreateAccountUseCase } from "../../application/use-cases/CreateAccountUseCase";
import { CreateTransactionUseCase } from "../../application/use-cases/CreateTransactionUseCase";
import { CreateAccountController } from "./controllers/CreateAccountController";
import { CreateTransactionController } from "./controllers/CreateTransactionController";
import { errorHandler } from "./middleware/errorHandler";
import { PrismaAccountRepository } from "../../infrastructure/repositories/PrismaAccountRepository";
import { GetAccountUseCase } from "../../application/use-cases/GetAccountUseCase";
import { GetAccountController } from "./controllers/GetAccountController";

import { GetAccountTransactionsUseCase } from "../../application/use-cases/GetAccountTransactionsUseCase";
import { GetAccountTransactionsController } from "./controllers/GetAccountTransactionsController";

const app = express();
app.use(express.json());

// Injeção de dependência manual

const accountRepository = new PrismaAccountRepository();

const createAccountUseCase = new CreateAccountUseCase(accountRepository);
const createTransactionUseCase = new CreateTransactionUseCase(
  accountRepository,
);
const getAccountUseCase = new GetAccountUseCase(accountRepository);

const createAccountController = new CreateAccountController(
  createAccountUseCase,
);

const createTransactionController = new CreateTransactionController(
  createTransactionUseCase,
);

const getAccountController = new GetAccountController(getAccountUseCase);

const getAccountTransactionsUseCase = new GetAccountTransactionsUseCase(
  accountRepository,
);

const getAccountTransactionsController = new GetAccountTransactionsController(
  getAccountTransactionsUseCase,
);

//
app.post("/accounts", async (req, res, next) => {
  try {
    await createAccountController.handle(req, res);
  } catch (error) {
    next(error);
  }
});

app.post("/transactions", async (req, res, next) => {
  try {
    await createTransactionController.handle(req, res);
  } catch (error) {
    next(error);
  }
});

app.get("/accounts/:id", async (req, res, next) => {
  try {
    await getAccountController.handle(req, res);
  } catch (error) {
    next(error);
  }
});

app.get("/accounts/:id/transactions", (req, res, next) => {
  try {
    getAccountTransactionsController.handle(req, res);
  } catch (error) {
    next(error);
  }
});

app.get("/health", (req, res) => {
  return res.status(200).json({ status: "ok" });
});

// Aplicando Middleware
app.use(errorHandler);

app.listen(3333, () => {
  console.log("Servidor Rodando no http://localhost:3333");
});
