import { Box } from "lucide-react";
import { Mail } from "lucide-react";
import { Headset } from "lucide-react";
import { MailCheck } from "lucide-react";
import { DIDNT_GET_MAIL, EMAIL_VERIFIED_TITLE } from "../../Constant/Constant";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { getLoading, getUser } from "../../Selectors/Selector";
import { useEffect, useRef, useState } from "react";
import { AppDispatch } from "../../Store/store";
import userVerify from "../../Store/Auth/Actions/Verify";
import Swal from "sweetalert2";
import { RotateCw } from "lucide-react";
import sendLink from "../../Store/Auth/Actions/SendLink";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { useTranslation } from "react-i18next";

export default function Authentication() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const user = useSelector(getUser);
  const isLoading = useSelector(getLoading);
  const token = searchParams.get("token");
  const hasFetched = useRef(false);
  const [currentTitle, setCurrentTitle] = useState("EMAIL_VERIFYING");
  useEffect(() => {
    if (token && !hasFetched.current) {
      hasFetched.current = true;
      dispatch(userVerify(String(token)))
        .unwrap()
        .then((data: any) => {
          if (data.success === true) {
            Swal.fire({
              title: EMAIL_VERIFIED_TITLE,
              text: data.message,
              icon: "success",
              confirmButtonText: "OK",
            });
            setCurrentTitle("EMAIL_VERIFIED");
            localStorage.clear();
            localStorage.setItem("token", String(token));
          } else {
            Swal.fire({
              title: { DIDNT_GET_MAIL },
              text: data.message,
              icon: "error",
              confirmButtonText: "OK",
            });
            setCurrentTitle("EMAIL_VERIFIED");
          }
        });
    }
  }, [token]);
  const handleContinue = () => {
    if (currentTitle === "EMAIL_VERIFIED") {
      navigate("/dashboard");
    }
  };
  const sendLinkAgain = () => {
    const token = localStorage.getItem("token");
    dispatch(sendLink(String(token)))
      .unwrap()
      .then((data) => {
        if (data.success) {
          toast.success(data.message, {
            autoClose: 3000,
            closeOnClick: true,
          });
        } else {
          toast.error(data.message, {
            autoClose: 3000,
            closeOnClick: true,
          });
        }
      });
  };
  return (
    <div className="bg-gray-100 h-screen">
      <ToastContainer />
      <div className="flex items-center justify-between mx-auto w-[91.67%] h-[6%]">
        <div className="mt-2">
          <Box />
        </div>
        <div className="mt-3">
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
      {location.pathname === "/auth" ? (
        <div
          className="border rounded-[16px] flex flex-col items-center border-gray-100 bg-white mb-0"
          style={{
            width: `28%`,
            height: `48.36%`,
            marginTop: `7.36%`,
            marginLeft: `36.33%`,
          }}
        >
          <div className="w-[80px] mx-auto mt-[2%] h-[80px] rounded-full bg-gradient-to-b from-[#ECEFF3] to-white flex items-center justify-center">
            <div className="h-[48px] w-[48px] rounded-full flex justify-center items-center shadow-lg bg-white">
              <Mail />
            </div>
          </div>
          <div className="w-[90%] h-[33%] mt-2">
            <div className="w-[80%] text-center mx-auto text-gray-700 font-poppins font-medium text-xl leading-9 tracking-normal">
              {t("AUTH.CHECK_MAIL_TITLE")}
            </div>
            <div className="w-[80%] text-center text-xs mx-auto text-gray-400 font-poppins font-normal leading-[25.6px] tracking-normal">
              {t("AUTH.CHECK_MAIL_BODY1")}
              <span className="font-poppins font-medium text-gray-500 text-xs leading-[25.6px] tracking-normal text-center">
                {user?.email}
              </span>
              {t("AUTH.CHECK_MAIL_BODY2")}
            </div>
          </div>
          <div className="w-[81%] h-[17%] mt-8">
            <div className="w-full h-[43%] text-center text-xs mx-auto text-gray-400 font-poppins font-normal leading-[25.6px] tracking-normal">
              {t("AUTH.DIDNT_GET_MAIL")}
            </div>
            <div
              onClick={sendLinkAgain}
              className={`w-full h-[57%] cursor-pointer text-xs font-poppins font-medium leading-[25.6px] tracking-normal text-center underline decoration-solid decoration-auto ${
                isLoading ? "opacity-50 cursor-not-allowed" : ""
              }`}
              style={isLoading ? { pointerEvents: "none" } : {}}
            >
              {t("AUTH.SEND_AGAIN")}
            </div>
          </div>
        </div>
      ) : (
        <div
          className="border rounded-[16px]  flex flex-col items-center border-gray-100 bg-white mb-0 pb-0"
          style={{
            width: `28%`,
            height: `50.36%`,
            marginTop: `6.36%`,
            marginLeft: `36.33%`,
          }}
        >
          <div className="w-[80px] mx-auto mt-[4%] h-[80px] rounded-full bg-gradient-to-b from-[#ECEFF3] to-white flex items-center justify-center">
            <div className="h-[48px] w-[48px] rounded-full flex justify-center items-center shadow-lg bg-white">
              {currentTitle === "EMAIL_VERIFYING" ? (
                <RotateCw className="animate-spin" />
              ) : (
                <MailCheck />
              )}
            </div>
          </div>
          <div className="w-[90%] h-[33%] mt-2">
            <div className="w-[80%] text-center mx-auto text-gray-700 font-poppins font-medium text-xl leading-9 tracking-normal">
              {t(`AUTH.${currentTitle}`)}
            </div>
            <div className="w-full mt-1 text-center text-xs mx-auto text-gray-500 font-poppins font-normal leading-[25.6px] tracking-normal">
              {t("AUTH.EMAIL_VERIFIED_BODY1")}
              <span className="font-poppins font-medium text-gray-500 text-xs leading-[25.6px] tracking-normal text-center">
                {user?.email}
              </span>
              {t("AUTH.EMAIL_VERIFIED_BODY2")}
            </div>
          </div>
          <input
            type="button"
            className="w-[90%] mt-[8%] text-white font-medium p-[8px] rounded-[12px] cursor-pointer"
            style={{ background: "#666D80" }}
            value={t("AUTH.CONTINUE")}
            onClick={handleContinue}
          />
        </div>
      )}
      <div className="flex mt-[10%] items-center justify-between mx-auto w-[91.67%] h-[6%]">
        <div className="w-[19%] " style={{ color: "#666D80" }}>
          {location.pathname === "/auth"
            ? `${t("AUTH.DASHBOARD")}`
            : `${t("AUTH.COPYRIGHT_TEXT")}`}
        </div>
        <div className="w-[8.2%] h-[32px] gap-1 p-1 inline-flex items-center text-xs rounded-[6px] border-[1px] border-[#DFE1E7] pr-[16px] pl-[16px] bg-white shadow-[0px_1px_2px_0px_#0D0D120F]">
          <Headset size={15} />
          {t("AUTH.GET_HELP")}
        </div>
      </div>
    </div>
  );
}
