import { NextFunction, Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import { equal } from "assert";
import axios from "axios";
import { currencyData } from "../currencyData";
import { string } from "zod";

const prismaClient = new PrismaClient();

const checkExpenseExceeded = async (
  userId: number,
  category: String,
  amount: number,
  currency: string,
  currencyRateData: any
) => {
  const totalAmount = await prismaClient.transaction.aggregate({
    _sum: {
      amount: true,
    },
    where: {
      from: userId,
      type: "Expense",
      category: String(category),
      status: "approved",
    },
  });
  const Threshold = await prismaClient.expenseLimit.findFirst({
    where: {
      userId: userId,
      category: String(category),
    },
  });
  const rate =
    currencyRateData.conversion_rates[
      Threshold?.currency as keyof typeof currencyRateData.conversion_rates
    ];
  const convertedAmount = Number(
    (Number(totalAmount._sum.amount?.add(amount)) * rate).toFixed(2)
  );
  if( Threshold?.amount !== undefined && amount>Threshold?.amount){
    return true;
  }
  if (
    totalAmount._sum.amount !== undefined &&
    Threshold?.amount !== undefined &&
    convertedAmount > Threshold?.amount
  ) {
    return true;
  } else return false;
};

const checkBudgetLimits = async (
  userId: number,
  accountId: number,
  category: string,
  rate: number
) => {
  const budget = await prismaClient.budget.findFirst({
    where: {
      userId: Number(userId),
      accountId: Number(accountId),
      category: String(category),
    },
  });

  if (!budget) return;

  const transactions = await prismaClient.transaction.findMany({
    where: {
      accountId: Number(accountId),
      category: String(category),
      from: userId,
      type: "Expense",
      status: "approved",
    },
  });

  const budgetCurrency = budget.currency;

  const currencyRateData = await axios.get(
    `https://v6.exchangerate-api.com/v6/${process.env.CURRENCY_CONVERTER_API_KEY}/latest/USD`
  );
  const currencyRates = currencyRateData.data.conversion_rates;

  const spent = transactions.reduce((sum, txn) => {
    let txnAmount = new Prisma.Decimal(txn.amount);

    if (txn.currency !== budgetCurrency) {
      const txnToUsd =
        currencyRates[txn.currency as keyof typeof currencyRates];
      const budgetToUsd =
        currencyRates[budgetCurrency as keyof typeof currencyRates];

      if (txnToUsd && budgetToUsd) {
        txnAmount = new Prisma.Decimal(Number(txn.amount) / txnToUsd).times(
          budgetToUsd
        );
      }
    }

    return sum.plus(txnAmount);
  }, new Prisma.Decimal(0));

  const budgetAmount = new Prisma.Decimal(budget.amount);
  const usedPercentage = ((Number(spent) / Number(budgetAmount)) * 100).toFixed(
    2
  );

  let notificationType: "success" | "warning" | "error" | "info" = "info";
  let message = `You have used ${usedPercentage}% of your ${budget.name} budget.`;

  if (spent.greaterThanOrEqualTo(budgetAmount)) {
    notificationType = "error";
    message = `⚠️ Your ${budget.name} budget has been exceeded by ${(
      Number(spent) - Number(budget.amount)
    ).toFixed(2)}! (${usedPercentage}%)`;
  } else if (spent.greaterThanOrEqualTo(budgetAmount.times(0.8))) {
    notificationType = "warning";
    message = `🚨 You have used ${usedPercentage}% of your ${budget.name} budget. Consider limiting expenses!`;
  } else if (spent.equals(budgetAmount)) {
    notificationType = "success";
    message = `✅ You have perfectly managed your ${budget.name} budget! (${usedPercentage}%)`;
  } else {
    notificationType = "info";
    message = `ℹ️ You have used ${usedPercentage}% of your ${budget.name} budget.`;
  }

  await prismaClient.notification.create({
    data: {
      userId: Number(userId),
      type: notificationType,
      message,
    },
  });
};
const checkSufficientBalance = async (
  accountId: number,
  transactionAmount: number,
  transactionCurrency: string
) => {
  const account = await prismaClient.account.findUnique({
    where: { id: accountId },
  });

  if (!account) throw new Error("Account not found");

  if (transactionAmount <= 0) throw new Error("Invalid transaction amount");

  const accountCurrency = account.currency;

  let convertedTransactionAmount = new Prisma.Decimal(transactionAmount);

  // If transaction currency differs from account currency, convert it
  if (transactionCurrency !== accountCurrency) {
    const currencyRateData = await axios.get(
      `https://v6.exchangerate-api.com/v6/${process.env.CURRENCY_CONVERTER_API_KEY}/latest/${transactionCurrency}`
    );
    const currencyRates = currencyRateData.data.conversion_rates;

    const conversionRate =
      currencyRates[accountCurrency as keyof typeof currencyRates];

    if (!conversionRate) {
      throw new Error(
        `Unable to retrieve exchange rate from ${transactionCurrency} to ${accountCurrency}`
      );
    }

    // Correcting the conversion direction
    convertedTransactionAmount = convertedTransactionAmount.times(conversionRate);
  }

  if (
    convertedTransactionAmount.greaterThan(new Prisma.Decimal(account.balance))
  ) {
    return {
      success: false,
      message: `Insufficient balance! Required: ${convertedTransactionAmount.toFixed(
        2
      )} ${account.currency}, Available: ${account.balance} ${
        account.currency
      }`,
    };
  }

  return { success: true, message: "Sufficient balance" };
};

export const changeAccountBalance = async (
  accountId: number,
  currency: string,
  type: string,
  amount: Number,
  currencyRateData: any
) => {
  const account = await prismaClient.account.findUnique({
    where: { id: accountId },
  });
  const rate =
    currencyRateData.conversion_rates[
      account?.currency as keyof typeof currencyRateData.conversion_rates
    ];
  const convertedAmount = Number((Number(amount) * rate).toFixed(2));
  if (type === "Expense") {
    const newAmount = Number(account?.balance) - convertedAmount;
    const updateAccount = await prismaClient.account.update({
      where: { id: accountId },
      data: {
        balance: newAmount,
      },
    });
  } else {
    const newAmount = Number(account?.balance) + convertedAmount;
    const updateAccount = await prismaClient.account.update({
      where: { id: accountId },
      data: {
        balance: newAmount,
      },
    });
  }
};
export const addTransaction = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    if (data.type === "Expense") {
      const { success, message } = await checkSufficientBalance(
        data.accountId,
        data.amount,
        data.currency
      );
      if (!success) {
        res.status(400).send({ success: false, message });
        return;
      }
    }
    const currencyRateData = await axios.get(
      `https://v6.exchangerate-api.com/v6/${process.env.CURRENCY_CONVERTER_API_KEY}/latest/${data.currency}`
    );
    // let currencyRateData = currencyData;
    const isExpenseExceeded = await checkExpenseExceeded(
      data.from,
      data.category,
      data.amount,
      data.currency,
      currencyRateData.data
    );
    if (isExpenseExceeded && data.type === "Expense") {
      const threshold = await prismaClient.expenseLimit.findFirst({
        where: {
          userId: data.from,
          category: String(data.category),
        },
      });
      const group = await prismaClient.family.findFirst({
        where: {
          id: threshold?.familyId,
        },
      });
      const newTransaction = await prismaClient.transaction.create({
        data,
      });
      await prismaClient.expenseRequest.create({
        data: {
          userId: Number(data.from),
          ApproverId: Number(group?.createdBy),
          transactionId: newTransaction.id,
        },
      });
      res.status(200).send({
        success: true,
        message: `Your Expense is exceeded in ${group?.name} Group. Request sent to admin for approval.`,
      });
    } else {
      data.status = "approved";
      const newTransaction = await prismaClient.transaction.create({
        data,
      });
      const budget = await prismaClient.budget.findFirst({
        where: {
          userId: Number(data.from),
          accountId: Number(data.accountId),
          category: String(data.category),
        },
      });
      const rate =
        currencyRateData.data.conversion_rates[
          budget?.currency as keyof typeof currencyRateData.data.conversion_rates
        ];
      await checkBudgetLimits(data.from, data.accountId, data.category, rate);
      await changeAccountBalance(
        data.accountId,
        data.currency,
        data.type,
        data.amount,
        currencyRateData.data
      );
      res.status(201).json({
        newTransaction,
        success: true,
        message: "Transaction created successfully",
      });
    }
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const getTransactions = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.query.userId);
    const page = 1;
    const limit = 5;
    const skip = (page - 1) * limit;

    const transactions = await prismaClient.transaction.findMany({
      where: {
        OR: [{ from: userId }, { to: userId }],
        status: "approved",
      },
      include: {
        account: true,
        fromUser: true,
        toUser: true,
      },
      skip,
      take: limit,
      orderBy: {
        date: "desc",
      },
    });

    const totalTransactions = await prismaClient.transaction.count({
      where: {
        OR: [{ from: userId }, { to: userId }],
        status: "approved",
      },
    });

    const totalPages = Math.ceil(totalTransactions / limit);

    res.status(200).json({
      transactions,
      currentPage: page,
      totalPages,
      totalTransactions,
      success: true,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const filterTransactions = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.query.userId);
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.limit) || 5;
    const type = String(req.query.type);
    const skip = (page - 1) * limit;
    const columnToSort = String(req.query.columnToSort) || "date";
    const sortDirection = String(req.query.sortDirection) || "desc";
    const search = req.query.search ? String(req.query.search).trim() : "";
    const fromDate = req.query.fromDate ? String(req.query.fromDate) : "";
    const toDate = req.query.toDate ? String(req.query.toDate) : "";
    const accountId = req.query.accountId ? Number(req.query.accountId) : 0;

    let whereCondition: any = {
      OR: [{ from: userId }, { to: userId }],
      status: "approved",
    };

    if (type && type !== "All") {
      whereCondition = { ...whereCondition, type };
    }

    if (accountId !== 0) {
      whereCondition.accountId = accountId;
    }

    let orderBy: any[] = [];
    if (columnToSort === "account") {
      orderBy.push({ account: { name: sortDirection } });
    } else if (columnToSort === "fromTo") {
      orderBy.push({ fromUser: { name: sortDirection } });
      orderBy.push({ toUser: { name: sortDirection } });
    } else if (columnToSort === "currency") {
      orderBy.push({ account: { currency: sortDirection } });
    } else {
      orderBy.push({ [columnToSort]: sortDirection });
    }

    if (search.length > 0) {
      whereCondition = search
        ? {
            ...whereCondition,
            OR: [
              { description: { contains: search } },
              { type: { contains: search } },
              { category: { contains: search } },
              {
                amount: {
                  equals: isNaN(Number(search)) ? undefined : Number(search),
                },
              },
              {
                fromUser: {
                  name: { contains: search },
                },
              },
              {
                toUser: {
                  name: { contains: search },
                },
              },
              {
                account: {
                  currency: { contains: search },
                },
              },
            ],
          }
        : { ...whereCondition };
    }

    if (fromDate && toDate) {
      whereCondition.date = {
        gte: fromDate,
        lte: toDate,
      };
    } else if (fromDate) {
      whereCondition.date = { gte: fromDate };
    } else if (toDate) {
      whereCondition.date = { lte: toDate };
    }

    const transactions = await prismaClient.transaction.findMany({
      where: whereCondition,
      include: {
        account: true,
        fromUser: true,
        toUser: true,
      },
      skip,
      take: limit,
      orderBy,
    });

    const totalTransactions = await prismaClient.transaction.count({
      where: whereCondition,
    });

    const totalPages = Math.ceil(totalTransactions / limit);
    res.status(200).json({
      transactions,
      currentPage: page,
      totalPages,
      totalTransactions,
      success: true,
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const deleteTransaction = async (req: Request, res: Response) => {
  try {
    const ids = req.body.ids;
    for (let id of ids) {
      const transaction = await prismaClient.transaction.findUnique({
        where: { id },
      });
      if (!transaction) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }
      await prismaClient.transaction.delete({
        where: { id },
      });
    }

    res.status(200).json({
      success: true,
      message: "Transaction deleted successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};

export const editTransaction = async (req: Request, res: Response) => {
  try {
    const id = Number(req.query.transactionId);
    const data = req.body;
    const transaction = await prismaClient.transaction.findFirst({
      where: { id },
    });
    const response = await prismaClient.transaction.update({
      where: { id },
      data: data,
    });

    const account = await prismaClient.account.findFirst({
      where: { id: response.accountId },
    });
    if (transaction?.amount !== response.amount) {
      const updateAccount = await prismaClient.account.update({
        where: { id: account?.id },
        data: {
          balance:
            Number(account?.balance) +
            (Number(response.amount) - Number(transaction?.amount)),
        },
      });
    }
    if (transaction?.type !== response.type) {
      const newAmount: Number =
        response.type === "Income"
          ? 2 * Number(response.amount)
          : -1 * 2 * Number(response.amount);
      const updateAccount = await prismaClient.account.update({
        where: { id: account?.id },
        data: {
          balance: Number(account?.balance) + Number(newAmount),
        },
      });
    }
    res.status(200).json({
      success: true,
      message: "Transaction Edited successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(409).json({ message: error.message });
  }
};
