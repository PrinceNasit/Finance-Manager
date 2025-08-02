import { NextFunction, Request, Response } from "express";
import { Prisma, PrismaClient } from "@prisma/client";
import { currencyData } from "../currencyData";
import axios from "axios";

const prismaClient = new PrismaClient();

export const addBudget = async (req: Request, res: Response) => {
  try {
    const data = req.body;
    const budget = await prismaClient.budget.create({ data });

    res.status(200).send({
      success: true,
      budget,
      message: "Budget created successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ message: error.message });
  }
};

export const getBudget = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.query.userId);
    const accountId = Number(req.query.account) || null;
    const requestedCurrency =
      req.query.currency !== "default" ? String(req.query.currency) : "default";

    const budgetsWithSpent = await getBudgets(
      userId,
      accountId,
      requestedCurrency
    );
    res.status(200).send({
      success: true,
      budgets: budgetsWithSpent,
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ message: error.message });
  }
};
export const getBudgets = async (
  userId: number,
  accountId: number | null,
  requestedCurrency: string | null
) => {
  const budgets = await prismaClient.budget.findMany({
    where: {
      userId: userId,
      ...(accountId && accountId !== 0 ? { accountId } : {}),
    },
    include: {
      user: true,
      account: true,
    },
  });

  const transactionsFrom = await prismaClient.transaction.findMany({
    where: { from: userId, type: "Expense", status: "approved" },
  });

  const transactionsTo = await prismaClient.transaction.findMany({
    where: { to: userId, type: "Income", status: "approved" },
  });

  const transactions = [...transactionsFrom, ...transactionsTo];

  const baseCurrency =
    requestedCurrency === "default" ? null : requestedCurrency;

  const currencyRateData = await axios.get(
    `https://v6.exchangerate-api.com/v6/${process.env.CURRENCY_CONVERTER_API_KEY}/latest/USD`
  );
  const currencyRates = currencyRateData.data.conversion_rates;

  const budgetsWithSpent = budgets.map((budget) => {
    const { accountId, category, currency: budgetCurrency } = budget;

    const relevantTransactions = transactions.filter(
      (txn) => txn.accountId === accountId && txn.category === category
    );

    const spent = relevantTransactions.reduce((sum, txn) => {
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

    let convertedAmount = new Prisma.Decimal(budget.amount);
    let convertedSpent = spent;

    if (baseCurrency && baseCurrency !== budgetCurrency) {
      const budgetToUsd =
        currencyRates[budgetCurrency as keyof typeof currencyRates];
      const requestedToUsd =
        currencyRates[baseCurrency as keyof typeof currencyRates];

      if (budgetToUsd && requestedToUsd) {
        const conversionRate = requestedToUsd / budgetToUsd;
        convertedAmount = convertedAmount.times(conversionRate);
        convertedSpent = convertedSpent.times(conversionRate);
      }
    }

    return {
      ...budget,
      amount: convertedAmount.toNumber(),
      spent: convertedSpent.toNumber(),
      currency: baseCurrency || budgetCurrency,
    };
  });

  return budgetsWithSpent;
};

export const deleteBudget = async (req: Request, res: Response) => {
  try {
    const budgetId = Number(req.query.budgetId);
    const response = await prismaClient.budget.delete({
      where: {
        id: budgetId,
      },
    });
    res.status(200).send({
      success: true,
      message: "Budget deleted successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ message: error.message });
  }
};

export const updateBudget = async (req: Request, res: Response) => {
  try {
    const budgetId = Number(req.query.budgetId);
    const data = req.body;
    const response = await prismaClient.budget.update({
      where: {
        id: budgetId,
      },
      data,
    });
    res.status(200).send({
      success: true,
      message: "Budget updated successfully",
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ message: error.message });
  }
};

export const formatRadialChartData = async (
  budgetData: { category: string; amount: number; spent: number }[]
) => {
  const categoryMap: {
    [key: string]: { totalBudget: number; totalSpent: number };
  } = {};

  budgetData.forEach((item) => {
    if (!categoryMap[item.category]) {
      categoryMap[item.category] = { totalBudget: 0, totalSpent: 0 };
    }

    categoryMap[item.category].totalBudget += item.amount;
    categoryMap[item.category].totalSpent += item.spent;
  });

  return Object.keys(categoryMap).map((category) => {
    const totalBudget = categoryMap[category].totalBudget;
    const totalSpent = categoryMap[category].totalSpent;
    const spentPercentage = (totalSpent / totalBudget) * 100;
    return {
      category,
      spentPercentage: Math.round(spentPercentage),
      fill: spentPercentage > 100 ? "#FF5733" : "#00C49F",
    };
  });
};
