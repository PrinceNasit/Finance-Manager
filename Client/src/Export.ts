import jsPDF from "jspdf";
import autoTable from "jspdf-autotable"; // Import autoTable properly

interface Transaction {
  toUser: any;
  fromUser: any;
  account: any;
  id: number;
  amount: number;
  type: string;
  description: string;
  category: string;
  date: string;
  accountId: number;
  from: number;
  to: number;
  currency:string;
}

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return date.toLocaleString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};
export const exportToPDF = (
  transactions: Transaction[],
  selectedColumns: string[],
  userName: string,
  accountName: string
) => {
  const doc = new jsPDF();
  doc.text(`Transaction Report for ${accountName}`, 14, 10);
  let newColumns = selectedColumns.filter((t) => t != "date");
  newColumns = [...newColumns, "type", "date"];
  const pdfHeaders = newColumns.map((col) => col.toUpperCase());

  const pdfRows = transactions.map((transaction) => {
    return newColumns.map((col) => {
      switch (col) {
        case "fromTo":
          return transaction.fromUser?.name === userName
            ? transaction.toUser?.name
            : transaction.fromUser?.name;
        case "amount":
          return transaction.amount;
        case "currency":
          return transaction.currency;
        case "type":
          return transaction.type;
        case "description":
          return transaction.description;
        case "category":
          return transaction.category;
        case "date":
          return formatDate(transaction.date);
        default:
          return "";
      }
    });
  });

  autoTable(doc, {
    head: [pdfHeaders],
    body: pdfRows,
    startY: 20,
    theme: "grid",
  });

  doc.save("transactions.pdf");
};

export const exportToCSV = (
  transactions: Transaction[],
  selectedColumns: string[],
  userName: string
) => {
  const csvHeaders = selectedColumns.map((col) => col.toUpperCase());
  const csvRows = transactions.map((transaction) => {
    return selectedColumns.map((col) => {
      switch (col) {
        case "fromTo":
          return transaction.fromUser?.name === userName
            ? transaction.toUser?.name
            : transaction.fromUser?.name;
        case "amount":
          return transaction.amount;
        case "currency":
          return transaction.account.currency;
        case "date":
          return formatDate(transaction.date);
        case "description":
          return transaction.description;
        default:
          return "";
      }
    });
  });

  let csvContent =
    "data:text/csv;charset=utf-8," +
    [csvHeaders.join(","), ...csvRows.map((row) => row.join(","))].join("\n");

  const encodedUri = encodeURI(csvContent);
  const link = document.createElement("a");
  link.setAttribute("href", encodedUri);
  link.setAttribute("download", "transactions.csv");
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};
