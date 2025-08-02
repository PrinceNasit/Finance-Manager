import {
  ChevronDown,
  ChevronsUpDown,
  Ellipsis,
  Search,
  Trash2,
} from "lucide-react";
import { useEffect, useState } from "react";
import ReactCountryFlag from "react-country-flag";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import DeleteTransaction from "./DeleteTransaction";
import { useDispatch, useSelector } from "react-redux";
import {
  getFilters,
  getTransactionsFromStore,
  getUser,
} from "../../Selectors/Selector";
import { AppDispatch } from "../../Store/store";
import getTransactions from "../../Store/Transaction/Actions/GetTransactions";
import filterTransactions from "../../Store/Transaction/Actions/FilterTransactions";
import { setFilters } from "../../Store/Transaction/transactionSlice";
import EditTransactionSidebar from "./EditTransactionSidebar";
import Pagination from "./Pagination";
import { TFunction } from "i18next";

const columnOptions = [
  { label: "From/To", value: "fromTo" },
  { label: "Amount", value: "amount" },
  { label: "Currency", value: "currency" },
  { label: "Date", value: "date" },
  { label: "Description", value: "description" },
  { label: "Category", value: "category" },
];
interface Transaction {
  account: any;
  id: number;
  amount: number;
  type: string;
  description: string;
  currency: string;
  category: string;
  date: string;
  accountId: number;
  from: number;
  to: number;
}
export default function TransactionTable({
  t,
}: {
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const transactions = useSelector(getTransactionsFromStore);
  const user = useSelector(getUser);
  const [isEditSidebarOpen, setIsEditSidebarOpen] = useState(false);
  const openEditSidebar = (transaction: Transaction) => {
    setEditSelectedTransaction(transaction);
    setIsEditSidebarOpen(true);
  };
  const filters = useSelector(getFilters);
  const [EditSelectedTransaction, setEditSelectedTransaction] =
    useState<Transaction>(transactions[0] || []);
  const closeEditSidebar = () => setIsEditSidebarOpen(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTransactions, setSelectedTransactions] = useState<number[]>(
    []
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [allSelected, setAllSelected] = useState(false);
  const handleSelectTransaction = (id: number) => {
    if (selectedTransactions.includes(id)) {
      setSelectedTransactions(selectedTransactions.filter((tid) => tid !== id));
    } else {
      setSelectedTransactions([...selectedTransactions, id]);
    }
  };
  const deleteTransactions = (selectedTransactions: number[]) => {
    if (selectedTransactions.length > 0) setIsDeleteModalOpen(true);
    else
      toast.warning("Please select a transaction to delete", {
        autoClose: 3000,
        closeOnClick: true,
      });
  };
  const selectedColumns = filters.selectedColumns;
  const handleColumnChange = (value: string) => {
    dispatch(
      setFilters({
        selectedColumns: selectedColumns.includes(value)
          ? selectedColumns.filter((col) => col !== value)
          : [...selectedColumns, value],
      })
    );
  };
  const handleSelectAll = () => {
    if (allSelected) {
      setSelectedTransactions([]);
    } else {
      setSelectedTransactions(transactions.map((t) => t.id));
    }
    setAllSelected(!allSelected);
  };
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

  const handleSort = (column: string) => {
    const direction = filters.sortDirection === "asc" ? "desc" : "asc";
    dispatch(setFilters({ columnToSort: column, sortDirection: direction }));
  };
  useEffect(() => {
    if (user?.id) {
      dispatch(getTransactions(user?.id))
        .unwrap()
        .then(() => {});
    }
  }, [user?.id]);

  useEffect(() => {
    if (user?.id) {
      dispatch(
        filterTransactions({
          userId: Number(user?.id),
        })
      )
        .unwrap()
        .then(() => {});
    }
  }, [filters]);

  return (
    <>
      {" "}
      <DeleteTransaction
        isDeleteModelOpen={isDeleteModalOpen}
        selectedTransactions={selectedTransactions}
        setIsDeleteModelOpen={setIsDeleteModalOpen}
        t={t}
      />
      <EditTransactionSidebar
        isEditSidebarOpen={isEditSidebarOpen}
        closeEditSidebar={closeEditSidebar}
        transaction={EditSelectedTransaction}
        t={t}
        key={EditSelectedTransaction.id}
      />
      <ToastContainer />
      <div className="w-[94%] z-0 h-[77%] border border-gray-100 mx-auto mt-[2%] rounded-lg">
        <div className="w-[97%] px-auto h-[6%] mx-auto mt-[1%] flex justify-between">
          <div className="w-[34%] h-full bg-gray-100 flex rounded-sm cursor-pointer">
            <div
              className={`w-[33%] h-[85%] flex items-center m-auto justify-center ${
                filters.type === "All" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ type: "All" }))}
            >
              {t("TRANSACTIONS.ALL")}
            </div>
            <div
              className={`w-[33%] h-[85%] flex items-center m-auto justify-center ${
                filters.type === "Income" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ type: "Income" }))}
            >
              {t("TRANSACTIONS.INCOME")}
            </div>
            <div
              className={`w-[33%] h-[85%] flex items-center m-auto justify-center ${
                filters.type === "Expense" ? "bg-white" : "text-gray-400"
              }`}
              onClick={() => dispatch(setFilters({ type: "Expense" }))}
            >
              {t("TRANSACTIONS.EXPENSE")}
            </div>
          </div>
          <div className="w-[43%] h-full flex gap-[2%] mr-[1%]">
            <div className="border gap-2 h-full border-gray-200 inline-flex rounded-[10px] p-[1%] w-[54%] text-gray-400 text-sm">
              <Search size={20} />
              <input
                className="border-none outline-none bg-transparent w-full text-gray-800 text-xs placeholder-gray-400"
                type="text"
                placeholder={t("TRANSACTIONS.SEARCH_TRANSACTION")}
                required
                onChange={(e) =>
                  dispatch(setFilters({ search: String(e.target.value) }))
                }
              />
            </div>
            <div className="relative w-[38%] h-[100%]">
              <button
                className="flex items-center justify-between h-[100%] border border-gray-300 rounded-lg px-1 py-1 w-full text-xs text-gray-700 bg-white"
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              >
                {t("TRANSACTIONS.SELECT_COLUMNS")}
                <ChevronDown size={18} />
              </button>

              {isDropdownOpen && (
                <div className="absolute z-10 top-full left-0 w-full text-xs mt-2 bg-white border border-gray-300 rounded-lg shadow-md p-2">
                  {columnOptions.map((option) => (
                    <label
                      key={option.value}
                      className="flex items-center gap-2 px-2 py-1 hover:bg-gray-100 rounded cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        className="accent-green-200"
                        checked={selectedColumns.includes(option.value)}
                        onChange={() => handleColumnChange(option.value)}
                      />
                      <span className="text-xs text-gray-700">
                        {option.label}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
            <div
              className="mt-[1%] cursor-pointer"
              onClick={() => deleteTransactions(selectedTransactions)}
            >
              <Trash2
                strokeWidth={selectedTransactions.length === 0 ? "1" : "2"}
              />
            </div>
          </div>
        </div>
        <div className="w-[97%] mx-auto z-0 mt-4 border border-gray-100 rounded-lg shadow-md overflow-hidden">
          <div className="overflow-y-auto max-h-[60vh]">
            <table className="w-full text-left border-collapse">
              <thead
                className={`sticky top-0 bg-gray-100  z-0 text-sm ${
                  isDeleteModalOpen ? "hidden" : ""
                }`}
              >
                <tr className="border-b border-gray-200">
                  <th className="p-3">
                    <input type="checkbox" onChange={() => handleSelectAll()} />
                  </th>
                  <th className="p-3 min-w-[120px]">
                    {selectedColumns.includes("fromTo") && (
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        To / From{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("fromTo")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    )}
                  </th>
                  {selectedColumns.includes("amount") && (
                    <th className="p-3 min-w-[100px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {t("TRANSACTIONS.AMOUNT")}{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("amount")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    </th>
                  )}
                  {selectedColumns.includes("currency") && (
                    <th className="p-3 min-w-[120px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {t("TRANSACTIONS.CURRENCY")}{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("currency")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    </th>
                  )}
                  {selectedColumns.includes("description") && (
                    <th className="p-3 min-w-[140px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {t("TRANSACTIONS.DESCRIPTION_TEXT")}{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("description")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    </th>
                  )}
                  {selectedColumns.includes("account") && (
                    <th className="p-3 min-w-[120px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {t("TRANSACTIONS.ACCOUNT")}{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("account")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    </th>
                  )}
                  {selectedColumns.includes("category") && (
                    <th className="p-3 min-w-[120px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {t("TRANSACTIONS.CATEGORY")}{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("category")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    </th>
                  )}

                  {selectedColumns.includes("date") && (
                    <th className="p-3 min-w-[110px]">
                      <div className="flex items-center gap-1 whitespace-nowrap">
                        {t("TRANSACTIONS.DATE")}{" "}
                        <ChevronsUpDown
                          onClick={() => handleSort("date")}
                          strokeWidth={1}
                          size={12}
                        />
                      </div>
                    </th>
                  )}
                  <th className="p-3"></th>
                </tr>
              </thead>

              <tbody>
                {transactions?.map((transaction) => (
                  <tr key={transaction.id} className="border-b border-gray-100">
                    <td className="p-3">
                      <input
                        type="checkbox"
                        checked={selectedTransactions.includes(transaction.id)}
                        onChange={() =>
                          handleSelectTransaction(Number(transaction.id))
                        }
                      />
                    </td>
                    {selectedColumns.includes("fromTo") && (
                      <td className="p-3 text-gray-900 font-bold">
                        {transaction.fromUser?.name === user?.name
                          ? transaction.toUser?.name
                          : transaction.fromUser?.name}
                      </td>
                    )}
                    {selectedColumns.includes("amount") && (
                      <td
                        className={`p-3 ${
                          transaction.type === "Income"
                            ? "text-green-600"
                            : "text-red-600"
                        }`}
                      >
                        {transaction.amount}
                      </td>
                    )}
                    {selectedColumns.includes("currency") && (
                      <td className="p-3">
                        {transaction.currency}{" "}
                        {
                          <ReactCountryFlag
                            countryCode={transaction.currency.substring(0, 2)}
                          />
                        }
                      </td>
                    )}
                    {selectedColumns.includes("description") && (
                      <td className="p-3">{transaction.description}</td>
                    )}
                    {selectedColumns.includes("account") && (
                      <td className="p-3">{transaction.account.accountType}</td>
                    )}
                    {selectedColumns.includes("category") && (
                      <td className="p-3">{transaction.category}</td>
                    )}

                    {selectedColumns.includes("date") && (
                      <td className="p-3">{formatDate(transaction.date)}</td>
                    )}
                    <td className="p-3 relative">
                      <div className="relative inline-block">
                        <Ellipsis
                          onClick={()=>openEditSidebar(transaction)}
                          size={30}
                          className="cursor-pointer z-0 border border-gray-100 rounded-md p-1"
                        />
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <Pagination t={t} />
      </div>
    </>
  );
}
