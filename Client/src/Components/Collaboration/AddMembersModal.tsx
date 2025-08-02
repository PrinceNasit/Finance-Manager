import Select from "react-select";
import { X } from "lucide-react";
import { useDispatch } from "react-redux";
import { useForm, Controller } from "react-hook-form";
import { AppDispatch } from "../../Store/store";
import addMembers from "../../Store/Collaboration/Actions/AddMembers";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Swal from "sweetalert2";
import { TFunction } from "i18next";

interface UserOption {
  value: number;
  label: string;
}

export default function AddMembersModal({
  familyId,
  existingUsers,
  onClose,
  t
}: {
  familyId: number;
  existingUsers: { id: number; name: string; email: string }[];
  onClose: () => void;
    t: TFunction<"translation", undefined>;
  
}) {
  const dispatch = useDispatch<AppDispatch>();
  const {
    handleSubmit,
    control,
    setValue,
    formState: { isSubmitting },
  } = useForm<{ users: UserOption[] }>({
    defaultValues: { users: [] },
  });

  const userOptions: UserOption[] = existingUsers.map((user) => ({
    value: user.id,
    label: user.name,
  }));

  const onSubmit = async (data: { users: UserOption[] }) => {
    if (data.users.length === 0) {
      Swal.fire({ icon: "warning", text: "Select users to add!" });
      return;
    }

    const userIds = data.users.map((user) => user.value);
    try {
      const response = await dispatch(addMembers({ familyId, userIds })).unwrap();

      Swal.fire({
        icon: response.success ? "success" : "error",
        text: response.message,
      });

      if (response.success) onClose();
    } catch (error) {
      Swal.fire({ icon: "error", text: "Failed to add members. Try again." });
    }
  };

  return (
    <div className="fixed z-20 inset-0 flex items-center justify-center bg-black/30 backdrop-blur-md">
      <ToastContainer/>
      <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-md">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">{t("ADD_MEMBERS.ADD_MEMBERS")}</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Controller
            name="users"
            control={control}
            render={({ field }) => (
              <Select
                {...field}
                options={userOptions}
                isMulti
                placeholder="Select users..."
                onChange={(selected) => setValue("users", selected as UserOption[])}
              />
            )}
          />

          <div className="mt-4 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 bg-gray-200 rounded-md">
              {t("ADD_MEMBERS.CANCEL")}
            </button>
            <button
              type="submit"
              disabled={isSubmitting}
              className={`px-4 py-2 text-white rounded-md ${
                isSubmitting ? "bg-gray-400 cursor-not-allowed" : "bg-green-600 hover:bg-green-700"
              }`}
            >
              {isSubmitting ? t("ADD_MEMBERS.ADDING") : t("ADD_MEMBERS.ADD")}
            </button> 
          </div>
        </form>
      </div>
    </div>
  );
}
