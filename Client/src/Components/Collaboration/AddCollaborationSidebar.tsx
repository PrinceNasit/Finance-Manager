import { X } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { getUser } from "../../Selectors/Selector";
import { AppDispatch } from "../../Store/store";
import addCollaboration from "../../Store/Collaboration/Actions/AddCollaboration";
import Swal from "sweetalert2";
import { TFunction } from "i18next";

interface FormData {
  name: string;
  createdBy: number;
}

export default function AddCollaborationSidebar({
  isSidebarOpen,
  closeSidebar,
  t,
}: {
  isSidebarOpen: boolean;
  closeSidebar: () => void;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    data.createdBy = Number(user?.id);
    dispatch(addCollaboration(data))
      .unwrap()
      .then((data) => {
        if (data.success) {
          Swal.fire({
            icon: "success",
            text: data.message,
          });
        } else {
          Swal.fire({
            icon: "error",
            text: data.message,
          });
        }
      });
    reset();
    closeSidebar();
  };

  return (
    <div
      className={`fixed inset-0 z-50 ${
        isSidebarOpen ? "block" : "hidden"
      } transition delay-100`}
    >
      <div
        className="fixed inset-0 bg-black opacity-50"
        onClick={closeSidebar}
      ></div>

      <div className="fixed right-0 top-0 h-full w-[25%] border border-gray-100 bg-white shadow-xl">
        <div className="flex justify-between h-full flex-col">
          <div className="h-[73%]">
            <div className="w-full h-[8%] flex justify-between items-center p-[2%]">
              <p className="w-[61%] ml-[4%] h-[35%] font-medium text-lg">
                {t("ADD_COLLABORATION.ADD_GROUP")}
              </p>
              <button
                onClick={closeSidebar}
                className="p-2 border mt-[6%] rounded-full cursor-pointer bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="max-w-lg mx-auto bg-white text-gray-800 p-4 rounded-lg">
              <form onSubmit={handleSubmit(onSubmit)}>
                <label htmlFor="name" className="block font-medium">
                {t("ADD_COLLABORATION.GROUP_NAME")}:
                </label>
                <input
                  {...register("name", { required: t("ADD_COLLABORATION.GROUP_NAME_REQUIRED") })}
                  type="text"
                  id="name"
                  className="w-full p-2 border border-gray-400 rounded mt-1"
                  placeholder={t("ADD_COLLABORATION.GROUP_NAME_PLACEHOLDER")}
                />
                {errors.name && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.name.message}
                  </p>
                )}

                <button
                  type="submit"
                  className="w-full mt-[4%] text-white cursor-pointer font-medium p-2 rounded bg-black"
                >
                  {t("ADD_COLLABORATION.CREATE")}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
