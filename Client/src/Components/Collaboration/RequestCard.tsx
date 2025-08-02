import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { AppDispatch } from "../../Store/store";
import responseRequest from "../../Store/Collaboration/Actions/ResponseRequest";
import Swal from "sweetalert2";
import { getUser } from "../../Selectors/Selector";
import { TFunction } from "i18next";

interface Request {
  id: number;
  userId: number;
  ApproverId: number;
  transactionId: number;
  reason: string | null;
  status: string;
  transaction: { category: string; amount: number };
  user: { id: number; name: string };
}

export default function RequestCard({
  request,
  t,
}: {
  request: Request;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const [reason, setReason] = useState("");
  const user = useSelector(getUser);
  const handleResponse = (id: number, reason: string, accept: Boolean) => {
    if (accept === false && reason.length === 0) {
      toast.warning("Add a reason", {
        autoClose: 3000,
        closeOnClick: true,
      });
      return;
    }
    dispatch(
      responseRequest({
        requestId: request.id,
        userId: request.userId,
        accept: accept,
        reason: reason,
        category: request.transaction.category,
        amount: request.transaction.amount,
        approverId: Number(user?.id),
      })
    )
      .unwrap()
      .then((data) => {
        if (data.success) {
          Swal.fire({
            icon: "success",
            text: data.message,
          });
        }
      });
  };
  return (
    <div className="bg-white p-2 border rounded-md m-2 border-gray-200">
      <ToastContainer />
      <div className="flex justify-between items-center">
        <p className="text-gray-900 font-semibold">{request.user.name}</p>
        <span className="text-xs px-2 py-1 rounded-full bg-yellow-100 text-yellow-800">
          {t(`REQUESTS.${request.status.toUpperCase()}`)}
        </span>
      </div>

      <div className="bg-gray-50 p-2 rounded-md ">
        <p className="text-sm text-gray-700">
          <span className="font-medium">Category:</span>{" "}
          {request.transaction.category}
        </p>
        <p className="text-sm text-gray-700">
          <span className="font-medium">Amount:</span> $
          {request.transaction.amount}
        </p>
      </div>

      {request.status === "pending" && request.ApproverId === user?.id && (
        <>
          <textarea
            className="w-full p-2 border rounded-md text-sm"
            placeholder="Add a reason..."
            required
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />

          <div className="flex justify-between mt-3">
            <button
              onClick={() => handleResponse(request.id, reason, false)}
              className="px-3 py-2 text-sm bg-red-500 text-white rounded-md hover:bg-red-600 transition"
            >
              Reject
            </button>
            <button
              onClick={() => handleResponse(request.id, reason, true)}
              className="px-3 py-2 text-sm bg-green-500 text-white rounded-md hover:bg-green-600 transition"
            >
              Accept
            </button>
          </div>
        </>
      )}
    </div>
  );
}
