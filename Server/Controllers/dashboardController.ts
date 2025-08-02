import { PrismaClient } from "@prisma/client";
import { Request, Response } from "express";
import { GoogleGenerativeAI } from "@google/generative-ai";
import {
  subDays,
  subWeeks,
  startOfDay,
  endOfDay,
  subMonths,
  subYears,
  format,
  differenceInDays,
} from "date-fns";
import { Decimal } from "@prisma/client/runtime/library";
import axios from "axios";
import { currencyData } from "../currencyData";
import { formatRadialChartData, getBudgets } from "./budgetController";

const genAI = new GoogleGenerativeAI(String(process.env.GEMINI_API_KEY));
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

const prismaClient = new PrismaClient();

export const getNews = async (req: Request, res: Response) => {
  try {
    const { data } = await axios.get(
      `https://api.worldnewsapi.com/search-news?&api-key=${process.env.NEWS_API_KEY}&language=en&categories=business`
    );
    // const data = {
    //   offset: 0,
    //   number: 10,
    //   available: 83,
    //   news: [
    //     {
    //       id: 206030983,
    //       title:
    //         "Nearly 30 aftershocks recorded around NJ quake epicenter since Friday",
    //       text: "New Jersey continues to shake after Friday’s 4.8-magnitude earthquake and likely will continue to do so for some time. Dozens of aftershocks were recorded in the Garden State since the rare quake hit, including one tremor of 3.8 after the initial event. But residents of NYC shouldn’t expect anything beyond possibly a light shake in the coming days. Rumbles were measured in 29 nine areas around Whitehouse Station, NJ, which was the epicenter of the quake, including near Tewksbury and Bedminster, according to the United States Geological Survey. The smaller temblors hit as far as 13 miles away from the epicenter. One clocked in at 1.9 just after 1 a.m. Saturday morning just north of Whitehouse Station — about 45 miles west of NYC — and another at 2.5 just before 7 a.m. near Gladstone, northeast of the epicenter. Over the next week, there is a 74% chance of additional 3-plus magnitude aftershocks, but the USGS does not foresee more than five occurring. There is just a 14% chance of a quake clocking in at a magnitude of 4 or higher, and likely only one will come this week. Over the course of the next month, however, the chance of a 3-plus magnitude quake rises to 84%, while a the chance of a 4 or greater is 18%. It’s almost certain — 98% — that more 3-plus magnitude shakers will come in the next year, the USGS said. The nearly 30 rumbles that followed the first quake aren’t a shock to geologists, though. “We do expect aftershocks like this to occur in the days, weeks and months after the main shock, so this is fully within the realm of what is expected,” USGS research geologist Alex Hatem told The Post. The chance of NYC feeling another rattle, however, is low. A light shake could be possible in the coming days, Hatem said, but nothing like the quake that rocked the Statue of Liberty and City Hall Friday or the aftershock that rippled through later that evening. The quake grounded flights and halted traffic around the Big Apple. “Should this sequence continue as it is, which we expect it to, there won’t be anything greater than what already happened,” Hatem said. Though researchers expect earthquakes to happen “anytime, anywhere,” it is a rare occurrence for New Jersey, which doesn’t lie on an active plate boundary, Hatem said. The incident did occur, however, near the Ramapo Fault, which is an ancient crack in the Earth’s crust. Faults lie on the edges of plates and can sometimes be the site of quakes. New Jersey Gov. Phil Murphy posted on X Saturday that the state’s emergency operations center was deactivated that morning. “We have had no reports of major damage to structures, roadways, or infrastructure as a result of yesterday’s earthquake,” Murphy said. Residents in several homes in Newark were able to return to their homes Friday night after being evacuated over concerns about possible structural damage. Gov. Hochul and Mayor Adams said there were no initial reports of injuries or damage in New York, though it later emerged that the walls of a school gym in Brooklyn suffered several cracks. Engineers with the city Department of Buildings ordered the gymnasium at J.H.S. 218 in East New York shut down until repairs are made. The earthquake was the biggest for the tri-state area since 1884. The USGS recently released a study that showed that about 75% of the US that could experience a damaging earthquake in the next 100 years. Friday’s rattle should be a “gentle reminder” to those on the East Coast, however, to be prepared and familiar with “drop, cover and hold on” actions to stay safe in the event of another quake. New York City officials were blasted for emergency alerts that didn’t go out until 25 minutes after the earthquake struck. Some NYC public school alerts didn’t go out until an hour and a half after the shock — and were resent Saturday morning, telling parents that dismissal would proceed as usual.",
    //       summary:
    //         "Twenty nine areas around Whitehouse Station, NJ, which was the epicenter of the quake, have since reported rumbles.",
    //       url: "https://nypost.com/2024/04/06/us-news/nearly-30-aftershocks-recorded-around-nj-quake-epicenter/",
    //       image:
    //         "https://nypost.com/wp-content/uploads/sites/2/2024/04/79582612.jpg?quality=75&strip=all&w=1200",
    //       video: "https://cdn.jwplayer.com/videos/70lDQJpg-RyIcpnTz.mp4",
    //       publish_date: "2024-04-06 22:44:18",
    //       authors: ["Deirdre Bardolf"],
    //       category: "environment",
    //       language: "en",
    //       source_country: "us",
    //       sentiment: -0.545,
    //     },
    //   ],
    // };
    const sentimentNews = await Promise.all(
      data.news.map(async (item:any) => {
        return {
          ...item,
          sentiment: await analyzeSentiment(
            item.title + " " + item.text + " " + item.summary
          ),
        };
      })
    );
    res.status(200).send({ news: sentimentNews });
  } catch (error: any) {
    console.log(error);
    res.status(500).send({ message: error.message });
  }
};
export const getDashboardData = async (req: Request, res: Response) => {
  try {
    const userId = req.query.userId;
    const interval = req.query.interval;
    const account = req.query.account;
    const currency = req.query.currency;
    const duration = req.query.duration;
    const type = req.query.type;
    const accounts = await prismaClient.account.findMany({
      where: {
        userId: Number(userId),
      },
    });

    const startDate = getIntervalStartDate(new Date(), String(interval));
    // let { data } = await axios.get(
    //   `https://v6.exchangerate-api.com/v6/${process.env.CURRENCY_CONVERTER_API_KEY}/latest/${currency}`
    // );

    const noOfDays = differenceInDays(new Date(), startDate);
    const lastStartDate = subDays(startDate, noOfDays);
    const lastEndData = subDays(new Date(), noOfDays);
    const data = currencyData;
    const recentTransactions = await getRecentTransactions(
      Number(userId),
      String(type),
      Number(account),
      duration !== "All"
        ? getIntervalStartDate(
            getIntervalStartDate(new Date(), String(duration)),
            String(duration)
          )
        : getIntervalStartDate(new Date(), "year"),
      duration !== "All"
        ? getIntervalStartDate(new Date(), String(duration))
        : new Date()
    );
    const expenseByCategory = await getAmountByCategory(
      Number(userId),
      "Expense",
      Number(account),
      startDate,
      new Date(),
      String(currency),
      data
    );
    const incomeByCategory = await getAmountByCategory(
      Number(userId),
      "Income",
      Number(account),
      startDate,
      new Date(),
      String(currency),
      data
    );
    const incomeExpenseDataByIntervals = await getIncomeExpenseByDate(
      Number(userId),
      Number(account),
      startDate,
      new Date(),
      String(currency),
      data
    );

    let { totalIncome, totalExpense } = await fetchIntervalData(
      Number(userId),
      Number(account),
      startDate,
      new Date(),
      String(currency),
      data
    );
    const lastIntervalData = await fetchIntervalData(
      Number(userId),
      Number(account),
      lastStartDate,
      lastEndData,
      String(currency),
      data
    );
    const lastIntervalIncome = lastIntervalData.totalIncome;
    const lastIntervalExpense = lastIntervalData.totalExpense;

    const incomeChange = calculatePercentageChange(
      Number(totalIncome),
      Number(lastIntervalIncome)
    );
    const expenseChange = calculatePercentageChange(
      Number(totalExpense),
      Number(lastIntervalExpense)
    );
    const amounts = accounts.map((account) => {
      if (account.currency !== currency) {
        const rate =
          data.conversion_rates[
            account.currency as keyof typeof data.conversion_rates
          ];
        return Number((Number(account.balance) / rate).toFixed(2));
      }
      return Number(account.balance.toFixed(2));
    });
    let newAmount = new Decimal(0);
    amounts.forEach((e) => {
      newAmount = newAmount.plus(new Decimal(e));
    });
    if (Number(account) !== 0) {
      const thisAccount = await prismaClient.account.findFirst({
        where: {
          id: Number(account),
        },
      });
      if (thisAccount?.currency !== currency) {
        const rate =
          data.conversion_rates[
            thisAccount?.currency as keyof typeof data.conversion_rates
          ];
        newAmount = new Decimal(
          (Number(thisAccount?.balance) / rate).toFixed(2)
        );
      } else newAmount = thisAccount?.balance || new Decimal(0);
    }

    const budgetsData = await getBudgets(
      Number(userId),
      Number(account),
      String(currency)
    );
    const budgetsDataResolved = await Promise.all(budgetsData);
    const budgetSpentData = await formatRadialChartData(budgetsDataResolved);
    res.json({
      accounts,
      balance: newAmount,
      totalIncome,
      totalExpense,
      incomeExpenseDataByIntervals,
      incomeByCategory,
      expenseByCategory,
      recentTransactions,
      budgetSpentData,
      incomeChange,
      expenseChange,
      success: true,
    });
  } catch (err: any) {
    console.log(err);
    res.status(500).send({ message: err.message });
  }
};

export const getFinancialHealthScore = async (req: Request, res: Response) => {
  try {
    const userId = Number(req.query.userId);

    const transactions = await prismaClient.transaction.findMany({
      where: {
        OR: [{ from: userId }, { to: userId }],
        status:"approved"
      },
    });
    if(transactions.length<2){
        res.status(200).send({
          success:true,
          score:0,
          recommendations:["No Enough data available."]
        })
        return;
    }
    const accounts = await prismaClient.account.findMany({
      where: { userId },
    });

    let totalIncome = 0;
    let totalExpenses = 0;
    let totalSavings = 0;
    let totalInvestments = 0;

    transactions.forEach((txn) => {
      if (txn.type === "Income") {
        totalIncome += Number(txn.amount);
      } else if (txn.type === "Expense") {
        totalExpenses += Number(txn.amount);
      }
    });

    accounts.forEach((account) => {
      totalSavings += Number(account.balance);
    });
    totalInvestments = 0.02 * totalSavings;
    const savingsRate = totalIncome ? (totalSavings / totalIncome) * 100 : 0;
    const expenseRate = totalIncome ? (totalExpenses / totalIncome) * 100 : 0;
    const investmentRate = totalIncome
      ? (totalInvestments / totalIncome) * 100
      : 0;

    let score = 100;
    let recommendations: string[] = [];

    if (score < 80) {
      recommendations.push("Increase income sources to stabilize cash flow.");
    }
    if (totalExpenses > totalIncome * 0.7) {
      recommendations.push(
        "Reduce unnecessary expenses and follow the 50/30/20 budget rule."
      );
    }
    if (totalSavings < totalIncome * 0.2) {
      recommendations.push(
        "Increase monthly savings to at least 20% of your income."
      );
    }
    if (totalInvestments < totalIncome * 0.3) {
      recommendations.push(
        "Allocate more funds to long-term investments for financial growth."
      );
    }
    if (score < 50) {
      recommendations.push(
        "Consider consulting a financial advisor for personalized strategies."
      );
    }
    if (expenseRate > 70) {
      score -= 20;
      recommendations.push(
        "Reduce your monthly expenses to less than 70% of your income."
      );
    }
    if (savingsRate < 20) {
      score -= 15;
      recommendations.push(
        "Increase your savings rate to at least 20% of your income."
      );
    }
    if (investmentRate < 10) {
      score -= 10;
      recommendations.push(
        "Consider investing at least 10% of your income for long-term growth."
      );
    }
    res.status(200).json({
      success: true,
      score,
      breakdown: {
        totalIncome,
        totalExpenses,
        totalSavings,
        totalInvestments,
        savingsRate,
        expenseRate,
        investmentRate,
      },
      recommendations,
    });
  } catch (error: any) {
    console.log(error);
    res.status(500).json({ success: false, message: "Internal Server Error" });
  }
};

const getIntervalStartDate = (date: Date, interval: string): Date => {
  switch (interval) {
    case "day":
      return subDays(date, 1);
    case "week":
      return subWeeks(date, 1);
    case "month":
      return subMonths(date, 1);
    case "year":
      return subYears(date, 1);
    default:
      throw new Error("Invalid interval");
  }
};

const fetchIntervalData = async (
  userId: number,
  accountId: number | null,
  startDate: Date,
  endDate: Date,
  currency: string,
  data: any
) => {
  let transactions = await prismaClient.transaction.findMany({
    where: {
      OR: [{ from: userId }, { to: userId }],
      ...(accountId && accountId !== 0 ? { accountId } : {}),
      type: "Income",
      date: {
        gte: startDate,
        lte: endDate,
      },
      status:"approved"
    },
    include: {
      account: true,
    },
  });
  const incomes = transactions.map((transaction) => {
    if (transaction.currency !== currency) {
      const rate =
        data.conversion_rates[
          transaction.currency as keyof typeof data.conversion_rates
        ];
      return Number((Number(transaction.amount) / rate).toFixed(2));
    }
    return transaction.amount;
  });
  let totalIncomeAmount = new Decimal(0);
  incomes.forEach((e) => {
    totalIncomeAmount = totalIncomeAmount.plus(new Decimal(e));
  });
  transactions = await prismaClient.transaction.findMany({
    where: {
      OR: [{ from: userId }, { to: userId }],
      ...(accountId && accountId !== 0 ? { accountId } : {}),
      type: "Expense",
      date: {
        gte: startDate,
        lte: endDate,
      },
      status:"approved"
    },
    include: {
      account: true,
    },
  });
  const expenses = transactions.map((transaction) => {
    if (transaction.currency !== currency) {
      const rate =
        data.conversion_rates[
          transaction.currency as keyof typeof data.conversion_rates
        ];
      return Number((Number(transaction.amount) / rate).toFixed(2));
    }
    return transaction.amount;
  });
  let totalExpenseAmount = new Decimal(0);
  expenses.forEach((e) => {
    totalExpenseAmount = totalExpenseAmount.plus(new Decimal(e));
  });

  return {
    totalIncome: totalIncomeAmount,
    totalExpense: totalExpenseAmount,
  };
};

const getIncomeExpenseByDate = async (
  userId: number,
  accountId: number | null,
  startDate: Date,
  endDate: Date,
  currency: string,
  data: any
) => {
  const transactions = await prismaClient.transaction.findMany({
    where: {
      OR: [{ from: userId }, { to: userId }],
      ...(accountId ? { accountId } : {}),
      date: {
        gte: startOfDay(startDate),
        lte: endOfDay(endDate),
      },
      status:"approved"
    },
    include: {
      account: true,
    },
    orderBy: {
      date: "asc",
    },
  });

  type GroupedTransactions = {
    [key: string]: {
      date: string;
      income: number;
      expense: number;
    };
  };

  const groupedByDate: GroupedTransactions = {};

  transactions.forEach((transaction) => {
    const dateStr = new Date(transaction.date).toISOString().split("T")[0];
    const transactionCurrency = transaction.currency;

    const rate =
      transactionCurrency && transactionCurrency !== currency
        ? data.conversion_rates[
            transactionCurrency as keyof typeof data.conversion_rates
          ] || 1
        : 1;

    const convertedAmount = new Decimal(transaction.amount).div(rate);

    if (!groupedByDate[dateStr]) {
      groupedByDate[dateStr] = {
        date: dateStr,
        income: 0,
        expense: 0,
      };
    }

    if (transaction.type === "Income") {
      groupedByDate[dateStr].income =
        groupedByDate[dateStr].income + Number(convertedAmount);
    } else if (transaction.type === "Expense") {
      groupedByDate[dateStr].expense =
        groupedByDate[dateStr].expense + Number(convertedAmount);
    }
  });

  const result = Object.values(groupedByDate).sort((a, b) =>
    a.date > b.date ? 1 : -1
  );
  return result;
};

const getAmountByCategory = async (
  userId: number,
  type: string,
  accountId: number | null,
  startDate: Date,
  endDate: Date,
  currency: string,
  data: any
) => {
  const transactions = await prismaClient.transaction.findMany({
    where: {
      OR: [{ from: userId }, { to: userId }],
      ...(accountId ? { accountId } : {}),
      type,
      date: {
        gte: startOfDay(startDate),
        lte: endOfDay(endDate),
      },
      status:"approved"
    },
    include: {
      account: true,
    },
  });

  const categoryMap: Record<string, Decimal> = {};

  transactions.forEach((transaction) => {
    const transactionCurrency = transaction.currency;
    const rate =
      transactionCurrency && transactionCurrency !== currency
        ? data.conversion_rates[
            transactionCurrency as keyof typeof data.conversion_rates
          ] || 1
        : 1;

    const convertedAmount = new Decimal(transaction.amount).div(rate);

    if (categoryMap[transaction.category]) {
      categoryMap[transaction.category] =
        categoryMap[transaction.category].plus(convertedAmount);
    } else {
      categoryMap[transaction.category] = convertedAmount;
    }
  });

  const result = Object.entries(categoryMap).map(([category, amount]) => ({
    category,
    amount: Number(amount.toFixed(2)),
  }));
  return result;
};

const getRecentTransactions = async (
  userId: number,
  type: string,
  accountId: number | null,
  startDate: Date,
  endDate: Date
) => {
  const transactions = await prismaClient.transaction.findMany({
    where: {
      OR: [{ from: userId }, { to: userId }],
      ...(accountId && accountId !== 0 ? { accountId } : {}),
      ...(type && type !== "All" ? { type } : {}),
      date: {
        gte: startOfDay(startDate),
        lte: endOfDay(endDate),
      },
      status:"approved"
    },
    orderBy: {
      date: "desc",
    },
    take: 3,
  });
  return transactions;
};

const calculatePercentageChange = (current: number, previous: number) => {
  if (previous === 0) return current > 0 ? 100 : 0; // Handle division by zero
  return Number((((current - previous) / previous) * 100).toFixed(2)); // Format to 2 decimal places
};

const analyzeSentiment = async (newsText: string) => {
  try {
    const prompt = `Analyze the sentiment of this news article for business and financial markets.
     Classify as Positive, Negative, or Neutral: "${newsText}" Give answer only in Positive, Negative and Neutral.`;
    const result = await model.generateContent(prompt);
    const sentiment = result.response.text().trim();
    if(sentiment.includes("Positive")) return "Positive"
    if(sentiment.includes("Neutral")) return "Neutral"
    if(sentiment.includes("Negative")) return "Negative";
    return "Unknown";
  } catch (error: any) {
    console.error(
      "Error analyzing sentiment:",
      error.response?.data || error.message
    );
    return "Unknown";
  }
};
