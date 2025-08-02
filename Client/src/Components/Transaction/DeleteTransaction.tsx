import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../Store/store";
import deleteTransaction from "../../Store/Transaction/Actions/deleteTransaction";
import Swal from "sweetalert2";
import { getUser } from "../../Selectors/Selector";
import { TFunction } from "i18next";

export default function DeleteTransaction({
  isDeleteModelOpen,
  setIsDeleteModelOpen,
  selectedTransactions,
  t,
}: {
  isDeleteModelOpen: boolean;
  setIsDeleteModelOpen: Function;
  selectedTransactions: Number[];
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);

  const handleDelete = () => {
    dispatch(
      deleteTransaction({ ids: selectedTransactions, userId: Number(user?.id) })
    )
      .unwrap()
      .then((data) => {
        if (data.success) {
          setIsDeleteModelOpen(false);
          Swal.fire({
            icon: "success",
            title: t("DELETE_TRANSACTION.SUCCESS"),
            text: data.message,
            showConfirmButton: false,
            timer: 1500,
          });
        } else {
          Swal.fire({
            icon: "error",
            title: t("DELETE_TRANSACTION.DELETE_FAILED"),
            text: data.message,
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
    setIsDeleteModelOpen(false);
  };

  return (
    <>
      {isDeleteModelOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-50 backdrop-blur confirm-dialog">
          <div className="relative px-4 min-h-screen md:flex md:items-center md:justify-center">
            <div className="opacity-25 w-full h-full absolute z-10 inset-0"></div>
            <div className="bg-white rounded-lg md:max-w-md md:mx-auto p-4 fixed inset-x-0 bottom-0 z-50 mb-4 mx-4 md:relative shadow-lg">
              <div className="md:flex items-center">
                <div className="rounded-full border border-gray-300 flex items-center justify-center w-16 h-16 flex-shrink-0 mx-auto">
                  <i className="bx bx-error text-3xl">&#9888;</i>
                </div>
                <div className="mt-4 md:mt-0 md:ml-6 text-center md:text-left">
                  <p className="font-bold">{t("WARNING")}</p>
                  <p className="text-sm text-gray-700 mt-1">
                    {t("DELETE_TRANSACTION.DELETE_CONFIRMATION")}
                  </p>
                </div>
              </div>
              <div className="text-center md:text-right mt-4 md:flex md:justify-end">
                <button
                  id="confirm-delete-btn"
                  onClick={() => handleDelete()}
                  className="block w-full cursor-pointer md:inline-block md:w-auto px-4 py-3 md:py-2 bg-red-200 text-red-700 rounded-lg font-semibold text-sm md:ml-2 md:order-2"
                >
                  {t("DELETE_TRANSACTION.DELETE")}
                </button>
                <button
                  id="confirm-cancel-btn"
                  onClick={() => setIsDeleteModelOpen(false)}
                  className="block w-full cursor-pointer md:inline-block md:w-auto px-4 py-3 md:py-2 bg-gray-200 rounded-lg font-semibold text-sm mt-4 md:mt-0 md:order-1"
                >
                  {t("DELETE_TRANSACTION.CANCEL")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
