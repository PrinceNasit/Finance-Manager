import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { getLoading, getUser } from "../../Selectors/Selector";
import getAllUsers from "../../Store/Auth/Actions/GetAllUsers";
import { AppDispatch } from "../../Store/store";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { X } from "lucide-react";
import editTransaction from "../../Store/Transaction/Actions/EditTransaction";
import Swal from "sweetalert2";
import { categories } from "../../Data/Categories";
import { TFunction } from "i18next";

interface User {
  id: number;
  name: string;
}

interface Transaction {
  id: number;
  amount: number;
  type: string;
  description: string;
  category: string;
  date: string;
  from: number;
  to: number;
}
export default function EditTransactionSidebar({
  isEditSidebarOpen,
  closeEditSidebar,
  transaction,
  t,
}: {
  isEditSidebarOpen: Boolean;
  closeEditSidebar: () => void;
  transaction: Transaction;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const isLoading = useSelector(getLoading);
  const user = useSelector(getUser);
  const Categories = categories;
  const [users, setUsers] = useState<User[]>([]);
  useEffect(() => {
    if (isEditSidebarOpen) {
      dispatch(getAllUsers())
        .unwrap()
        .then((data) => {
          if (data.success) {
            setUsers(data.users?.filter((u: User) => u.id !== user?.id));
          }
        });
    }
  }, [isEditSidebarOpen]);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      to: Number(transaction?.to),
      amount: transaction?.amount,
      type: transaction?.type,
      description: transaction?.description,
      category: transaction?.category,
      date: transaction?.date
        ? new Date(transaction.date).toISOString().slice(0, 16)
        : "",
    },
  });

  useEffect(() => {
    if (transaction) {
      reset({
        to: Number(transaction.to),
        amount: transaction.amount,
        type: transaction.type,
        description: transaction.description,
        category: transaction.category,
        date: transaction?.date
          ? new Date(transaction.date).toISOString().slice(0, 16)
          : "",
      });
    }
  }, [transaction, reset]);

  const onSubmit = (data: any) => {
    data.to = Number(data.to);
    data.amount = Number(data.amount);
    if (data.date) data.date = new Date(data.date);
    else data.date = transaction.date;
    dispatch(
      editTransaction({ data, id: transaction.id, userId: Number(user?.id) })
    )
      .unwrap()
      .then((data) => {
        if (data?.success) {
          console.log(data);
          Swal.fire({
            icon: "success",
            title: "",
            text: data.message,
          });
          closeEditSidebar();
        } else {
          toast.error(data.message, {
            autoClose: 3000,
            closeOnClick: true,
          });
        }
      });
  };

  return (
    <div>
      <div
        className={`fixed inset-0 z-50 ${
          isEditSidebarOpen ? "block" : "hidden"
        } transition delay-100`}
      >
        <div
          className="fixed inset-0 bg-black opacity-50"
          onClick={closeEditSidebar}
        ></div>

        <div className="fixed right-0 top-0 h-full w-[32%] border border-gray-100 bg-white shadow-xl">
          <ToastContainer />

          <div className="flex justify-between h-full flex-col">
            <div className="h-[73%]">
              <div className="w-full h-[8%] flex justify-between items-center p-[2%]">
                <p className="w-[61%] h-[35%] font-medium text-lg">
                  {t("EDIT_TRANSACTION.EDIT_TRANSACTION")}
                </p>
                <button
                  onClick={closeEditSidebar}
                  className="p-2 border rounded-full mt-[6%] cursor-pointer bg-gray-100"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="max-w-lg mx-auto bg-white text-gray-800 p-6 rounded-lg">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-2">
                  <div>
                    <label className="block font-medium">
                      {t("EDIT_TRANSACTION.TO")}{" "}
                    </label>
                    <select
                      {...register("to", { required: "Receiver is required" })}
                      className="w-full p-1 border rounded"
                    >
                      <option value="">
                        {t("EDIT_TRANSACTION.SELECT_USER")}
                      </option>
                      {users.map((user) => (
                        <option key={user.id} value={Number(user.id)}>
                          {user.name}
                        </option>
                      ))}
                    </select>
                    {errors.to && (
                      <p className="text-red-500">{errors.to.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {t("EDIT_TRANSACTION.AMOUNT")}
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      {...register("amount", {
                        required: "Amount is required",
                        min: 0.01,
                      })}
                      className="w-full p-1 border rounded"
                      placeholder="Ex: 9000"
                    />
                    {errors.amount && (
                      <p className="text-red-500">{errors.amount.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {t("EDIT_TRANSACTION.TRANSACTION_TYPE")}
                    </label>
                    <select
                      {...register("type", { required: "Type is required" })}
                      className="w-full p-1 border rounded"
                    >
                      <option value="Income">
                        {t("EDIT_TRANSACTION.INCOME")}
                      </option>
                      <option value="Expense">
                        {t("EDIT_TRANSACTION.EXPENSE")}
                      </option>
                    </select>
                    {errors.type && (
                      <p className="text-red-500">{errors.type.message}</p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {t("EDIT_TRANSACTION.DESCRIPTION")}
                    </label>
                    <textarea
                      {...register("description", {
                        required: "Description is required",
                        minLength: 5,
                      })}
                      className="w-full p-2 border rounded"
                      placeholder="Ex: Payment for rent"
                    />
                    {errors.description && (
                      <p className="text-red-500">
                        {errors.description.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block font-medium">
                      {t("EDIT_TRANSACTION.CATEGORY")}
                    </label>
                    <select
                      {...register("category", {
                        required: "Category is required",
                      })}
                      className="w-full p-1 border rounded"
                    >
                      {Categories.map((category) => {
                        return (
                          <option value={category.value} key={category.value}>
                            {category.label}
                          </option>
                        );
                      })}
                    </select>
                    {errors.category && (
                      <p className="text-red-500">{errors.category.message}</p>
                    )}
                  </div>
                  <div>
                    <label className="block font-medium">
                      {t("EDIT_TRANSACTION.DATE")}
                    </label>
                    <input
                      type="datetime-local"
                      {...register("date")}
                      className="w-full p-1 border rounded"
                      placeholder="Ex: Payment for rent"
                    />
                    {errors.date && (
                      <p className="text-red-500">{errors.date.message}</p>
                    )}
                  </div>
                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full mt-[30%] text-white cursor-pointer font-medium p-2 rounded bg-black"
                    disabled={Boolean(isLoading)}
                  >
                    {t("EDIT_TRANSACTION.CONFIRM")}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
