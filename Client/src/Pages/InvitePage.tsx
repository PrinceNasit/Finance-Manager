import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import { CheckCircle, XCircle, Users, Mail, Calendar } from "lucide-react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../Store/store";
import getUserById from "../Store/Auth/Actions/GetUserById";
import Swal from "sweetalert2";
import getCollaborationById from "../Store/Collaboration/Actions/GetCollaboratiobById";
import responseInvite from "../Store/Collaboration/Actions/ResponseInvite";

interface Collaboration {
  id: number;
  name: string;
  createdAt: string;
  members: number;
  created_by: {
    id: number;
    email: string;
    name: string;
  };
}

export default function InvitePage() {
  const dispatch = useDispatch<AppDispatch>();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [userStatus, setUserStatus] = useState<string>("");
  const [collaboration, setCollaboration] = useState<Collaboration>({
    name: "",
    id: 0,
    created_by: {
      id: 0,
      email: "",
      name: "",
    },
    createdAt: String(new Date()),
    members: 0,
  });

  const token = searchParams.get("token");
  const userId = searchParams.get("userId");
  const familyId = searchParams.get("familyId");

  useEffect(() => {
    if (!userId) {
      setError("Invalid invitation link.");
      setLoading(false);
      return;
    }

    dispatch(getUserById(Number(userId)))
      .unwrap()
      .then((data) => {
        if (data.success) {
          localStorage.setItem("token", data.token);
        } else {
          Swal.fire({ icon: "warning", text: data.message });
        }
      });

    dispatch(
      getCollaborationById({
        familyId: Number(familyId),
        userId: Number(userId),
      })
    )
      .unwrap()
      .then((data) => {
        if (data.success) {
          console.log(data);
          setCollaboration(data.collaboration);
          setUserStatus(data.status);
          setLoading(false);
        } else {
          Swal.fire({ icon: "warning", text: data.message });
        }
      });
  }, [token, userId]);

  const handleResponse = async (accept: boolean) => {
    try {
      dispatch(
        responseInvite({
          userId: Number(userId),
          familyId: Number(familyId),
          accept,
        })
      )
        .unwrap()
        .then((data) => {
          if (data.success) {
            if (accept) {
              Swal.fire({ icon: "success", text: "Invitation accepted!" });
              navigate("/dashboard");
            } else {
              Swal.fire({ icon: "success", text: "Invitation rejected." });
              setUserStatus("rejected");
            }
          } else {
            Swal.fire({ icon: "error", text: data.message });
          }
        });
    } catch {
      alert("Something went wrong. Please try again.");
    }
  };

  if (loading) return <div className="text-center p-6">Loading...</div>;
  if (error) return <div className="text-center p-6 text-red-500">{error}</div>;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-md p-5">
      <div className="w-full max-w-md bg-white shadow-2xl rounded-xl p-6 border border-gray-200">
        {userStatus === "pending" ? (
          <>
            <div className="flex items-center gap-3">
              <div className="bg-blue-100 p-3 rounded-lg">
                <Users size={28} className="text-blue-600" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {collaboration.name}
                </h3>
                <p className="text-sm text-gray-500">
                  Members: #{collaboration.members}
                </p>
              </div>
            </div>

            <div className="mt-4 space-y-2">
              <div className="flex items-center gap-2 text-gray-700">
                <Mail size={18} className="text-blue-600" />
                <p className="text-sm">{collaboration.created_by.email}</p>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Users size={18} className="text-blue-600" />
                <p className="text-sm">
                  Created by:{" "}
                  <span className="font-medium">
                    {collaboration.created_by.name}
                  </span>
                </p>
              </div>
              <div className="flex items-center gap-2 text-gray-700">
                <Calendar size={18} className="text-blue-600" />
                <p className="text-sm">
                  Created on:{" "}
                  {new Date(collaboration.createdAt).toLocaleDateString()}
                </p>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <button
                onClick={() => handleResponse(true)}
                className="flex-1 flex items-center font-medium justify-center gap-2 text-white cursor-pointer bg-gray-800 hover:bg-gray-900 transition px-4 py-2 rounded-lg text-sm"
              >
                <CheckCircle size={18} /> Accept
              </button>
              <button
                onClick={() => handleResponse(false)}
                className="flex-1 flex items-center font-medium justify-center gap-2 text-white cursor-pointer bg-gray-800 hover:bg-gray-900 transition px-4 py-2 rounded-lg text-sm"
              >
                <XCircle size={18} /> Reject
              </button>
            </div>
          </>
        ) : userStatus === "approved" ? (
          <div className="text-center text-green-600 font-medium">
            ✅ You have already joined the group.
          </div>
        ) : userStatus === "rejected" ? (
          <div className="text-center text-red-600 font-medium">
            ❌ You have rejected the invite. Contact the admin to receive
            another invite.
          </div>
        ) : (
          <div className="text-center text-gray-700 font-medium">
            Your group invite request is no longer available. Contact the admin
            to receive another invite.
          </div>
        )}
      </div>
    </div>
  );
}
