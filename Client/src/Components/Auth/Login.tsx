import { Link, useNavigate } from "react-router-dom";
import { Box } from "lucide-react";
import { User } from "lucide-react";
import { Mail } from "lucide-react";
import { LockKeyhole } from "lucide-react";
import { useForm, SubmitHandler } from "react-hook-form";
import Swal from "sweetalert2";
import { getLoading } from "../../Selectors/Selector";
import { RotateCw } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../Store/store";
import userLogin from "../../Store/Auth/Actions/Login";
import { useTranslation } from "react-i18next";

interface Inputs {
  email: string;
  password: string;
}

export default function Login() {
  const { t, i18n } = useTranslation();
  const dispatch = useDispatch<AppDispatch>();
  const isLoading = useSelector(getLoading);
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<Inputs>();
  const onSubmit: SubmitHandler<Inputs> = (data) => {
    dispatch(userLogin(data))
      .unwrap()
      .then((data) => {
        if (data?.success) {
          Swal.fire({
            icon: "success",
            title: "",
            text: data.message,
          });
          navigate("/dashboard");
        } else {
          Swal.fire({
            icon: "error",
            title: "",
            text: data.message,
          });
        }
      });
  };
  const navigate = useNavigate();
  return (
    <div className="bg-gray-100 h-screen">
      <div className="flex items-center justify-between mx-auto w-[91.67%] h-[6%]">
        <div>
          <Box />
        </div>
        <div className="flex" style={{ color: "#666D80" }}>
          {t("LOGIN.DONT_HAVE_ACCOUNT")}{" "}
          <span className="mx-1 font-bold underline hover:cursor-pointer w-fit">
            <Link to="/register"> {t("LOGIN.REGISTER")}</Link>
          </span>
        </div>
      </div>
      <div
        className="border rounded-[16px] flex flex-col items-center border-gray-100 bg-white "
        style={{
          width: `30%`,
          height: `62.36%`,
          marginTop: `4.36%`,
          marginLeft: `33.33%`,
        }}
      >
        <div className="w-[80px] mx-auto mt-[1%] h-[80px] rounded-full bg-gradient-to-b from-[#ECEFF3] to-white flex items-center justify-center">
          <div className="h-[48px] w-[48px] rounded-full flex justify-center items-center shadow-lg bg-white">
            <User />
          </div>
        </div>
        <div className="mx-auto text-center w-[60%] mt-[1%] h-[12.45%]">
          <div className="text-xl font-medium h-[54.45%]">
            {t("LOGIN.WELCOME")}
          </div>
          <div className="w-full mt-[1%] text-sm text-gray-400 font-light h-[46%]">
            {t("LOGIN.TEXT")}
          </div>
        </div>
        <div className="w-[90%] h-[36.54%] m-[16px]">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="h-[36%]">
              <label htmlFor="email" className="p-[1px] font-medium text-black">
                {t("LOGIN.EMAIL")}
              </label>{" "}
              <br />
              <div className="border gap-2 border-gray-200 rounded-[10px] inline-flex p-[12px] w-full text-gray-900 h-[63%] text-sm">
                <Mail size={20} />
                <input
                  required
                  type="text"
                  placeholder={t("LOGIN.PLACEHOLDER.EMAIL")}
                  className="border-none outline-none bg-transparent w-full"
                  {...register("email")}
                />
              </div>
            </div>
            <div className="h-[36%] mt-[1%]">
              <label
                htmlFor="password"
                className="p-[1px] font-medium text-black"
              >
                {t("LOGIN.PASSWORD")}
              </label>{" "}
              <br />
              <div className="border gap-2 border-gray-200 inline-flex rounded-[10px] p-[12px] w-full text-gray-900 h-[63%] text-sm">
                <LockKeyhole size={20} />
                <input
                  className="border-none outline-none bg-transparent w-full"
                  type="password"
                  placeholder={t("LOGIN.PLACEHOLDER.PASSWORD")}
                  {...register("password")}
                  required
                />
              </div>
            </div>
            <div className="w-full flex justify-between mt-[2%]">
              <div className="w-[31%] font-light text-sm text-gray-800">
                <input type="checkbox" className="inline mr-1" name="" id="" />
                {t("LOGIN.REMEMBER_ME")}
              </div>
              <div className="hover:underline underline hover:text-red-500 hover:cursor-pointer">
                {t("LOGIN.FORGOT_PASSWORD")}
              </div>
            </div>

            {isLoading ? (
              <div
                className="w-full mt-[1.5%] text-white font-medium p-[12px] rounded-[12px]  inset-0 h-[48px] flex items-center justify-center "
                style={{ background: "#666D80" }}
              >
                <RotateCw className="animate-spin text-white" size={30} />
              </div>
            ) : (
              <input
                type="submit"
                className="w-full mt-[1.5%] text-white font-medium p-[12px] rounded-[12px] cursor-pointer"
                style={{ background: "#666D80" }}
                value={t("LOGIN.SIGN_IN")}
                disabled={isLoading}
              />
            )}
          </form>
        </div>
      </div>
      <div className="flex mt-[7%] items-center justify-between mx-auto w-[91.67%] h-[6%]">
        <div className="w-[29%] " style={{ color: "#666D80" }}>
          {t("LOGIN.COPYRIGHT_TEXT")}
        </div>
        <div>
          <select
            className="p-2 bg-white border rounded-md"
            onChange={(e) => i18n.changeLanguage(e.target.value)}
            defaultValue={i18n.language}
          >
            <option selected={i18n.language === "en"} value="en">
              English
            </option>
            <option selected={i18n.language === "gu"} value="gu">
              Gujarati
            </option>
            <option selected={i18n.language === "hi"} value="hi">
              Hindi
            </option>
          </select>
        </div>
      </div>
    </div>
  );
}
