import { UserPlus, Users, X } from "lucide-react";
import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { AppDispatch } from "../../Store/store";
import AddMembersModal from "./AddMembersModal";
import AddThresholdModal from "./AddThresholdModal";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import getFamilyGroupMembers from "../../Store/Collaboration/Actions/GetFamilyGroupMembers";
import getUserThreshold from "../../Store/Collaboration/Actions/GetUsersThreshold";
import ReactCountryFlag from "react-country-flag";
import { TFunction } from "i18next";
interface User {
  id: number;
  name: string;
  email: string;
}

interface FamilyMember {
  id: number;
  familyId: number;
  userId: number;
  status: string;
  user: {
    id: number;
    name: string;
    email: string;
  };
  thresholds?: {
    category: string;
    currency: string;
    amount: number;
    user: {
      name: string;
    };
  }[];
}

export default function CollaborationCard({
  id,
  name,
  createdAt,
  createdBy,
  users,
  role,
  t,
}: {
  id: number;
  name: string;
  createdAt: Date;
  createdBy: string;
  users: User[];
  role: string;
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const [isExpanded, setIsExpanded] = useState(false);
  const [isMembersModalOpen, setMembersModalOpen] = useState(false);
  const [isThresholdModalOpen, setThresholdModalOpen] = useState(false);
  const [selectedMember, setSelectedMember] = useState<User | null>(null);
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>([]);

  const [isViewThresholdModalOpen, setViewThresholdModalOpen] = useState(false);
  const [selectedThresholds, setSelectedThresholds] = useState<
    {
      category: string;
      currency: string;
      amount: number;
      user: { name: string };
    }[]
  >([]);

  const userOptions = users.map((user) => {
    return { value: user.id, label: user.name };
  });

  const toggleExpand = () => {
    dispatch(getFamilyGroupMembers(id))
      .unwrap()
      .then((data) => {
        if (data.success) {
          setFamilyMembers(data.familyMembers);
        }
      });
    setIsExpanded(!isExpanded);
  };

  const showThresholds = (userId: number) => {
    dispatch(getUserThreshold({ userId: Number(userId), familyId: id }))
      .unwrap()
      .then((data) => {
        if (data.success) {
          setSelectedThresholds(data.thresholds);
        }
      });
    setViewThresholdModalOpen(true);
  };

  return (
    <div className="w-full z-0 h-fit max-w-sm bg-white shadow-lg rounded-xl p-5 border border-gray-200 hover:shadow-xl transition relative mb-4">
      <ToastContainer />
      <div
        className="flex items-center gap-3 cursor-pointer"
        onClick={toggleExpand}
      >
        <div className="bg-blue-100 p-3 rounded-lg">
          <Users size={24} className="text-blue-600" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{name}</h3>
          <p className="text-sm text-gray-500">
            {t("COLLABORATION_CARD.CREATED_BY")}: <span className="font-medium">{createdBy}</span>
          </p>
          <p className="text-xs text-gray-400">
            {new Date(createdAt).toLocaleDateString()}
          </p>
        </div>
      </div>

      {isExpanded && (
        <div className="mt-4 border-t pt-4">
          <h4 className="text-md font-semibold mb-2">{t("COLLABORATION_CARD.GROUP_MEMBERS")}</h4>
          <div className="space-y-2">
            {familyMembers.map((member) => (
              <div
                key={member.id}
                className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg"
              >
                <span className="text-sm font-medium">{member.user.name}</span>
                <div className="flex gap-2">
                  {role === "admin" && (
                    <button
                      onClick={() => {
                        setSelectedMember(member.user);
                        setThresholdModalOpen(true);
                      }}
                      className="bg-gray-900 hover:bg-gray-600 transition delay-150 cursor-pointer text-white px-3 py-1 rounded text-xs"
                    >
                      {t("COLLABORATION_CARD.ADD_THRESHOLD")}
                    </button>
                  )}
                  <button
                    onClick={() => showThresholds(member.user.id)}
                    className="bg-gray-900 hover:bg-gray-600 transition delay-150 cursor-pointer text-white px-3 py-1 rounded text-xs"
                  >
                    {t("COLLABORATION_CARD.VIEW_THRESHOLD")}
                  </button>
                </div>
              </div>
            ))}
          </div>

          {role === "admin" && (
            <div className="mt-4">
              <button
                onClick={() => setMembersModalOpen(true)}
                className="flex-1 flex w-full justify-center items-center gap-2 cursor-pointer text-white bg-black hover:bg-gray-900 transition px-4 py-2 rounded-lg text-sm"
              >
                <UserPlus size={16} /> {t("COLLABORATION_CARD.ADD_MEMBERS")}
              </button>
            </div>
          )}
        </div>
      )}

      {isViewThresholdModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/10 backdrop-blur-md z-50">
          <div className="bg-white p-6 rounded-lg shadow-xl w-[90%] max-w-md">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg font-semibold">{t("COLLABORATION_CARD.THRESHOLDS_FOR")} {name}</h2>
              <button
                onClick={() => setViewThresholdModalOpen(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X size={20} />
              </button>
            </div>
            <div className="space-y-4 bg-white p-4 rounded-lg shadow-md border">
              <h3 className="text-lg font-semibold text-gray-900 border-b pb-2">
                {selectedThresholds.length > 0 &&
                  selectedThresholds[0].user.name}
                's Thresholds
              </h3>
              {selectedThresholds.length > 0 ? (
                selectedThresholds.map((threshold, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between bg-gray-50 p-3 rounded-lg border shadow-sm"
                  >
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        {threshold.category}
                      </p>
                      <p className="text-sm text-gray-600 flex items-center gap-2">
                        {threshold.currency}{" "}
                        <ReactCountryFlag
                          countryCode={threshold.currency.substring(0, 2)}
                          className="w-5 h-5"
                        />
                      </p>
                    </div>
                    <span className="text-sm font-medium text-green-600">
                      {threshold.amount}
                    </span>
                  </div>
                ))
              ) : (
                <p className="text-sm text-gray-500 text-center">
                  {t("COLLABORATION_CARD.NO_THRESHOLDS_SET")}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
      {isMembersModalOpen && (
        <AddMembersModal
          familyId={id}
          existingUsers={users}
          onClose={() => setMembersModalOpen(false)}
          t={t}
        />
      )}

      {isThresholdModalOpen && selectedMember && (
        <AddThresholdModal
          member={selectedMember}
          familyId={id}
          onClose={() => setThresholdModalOpen(false)}
          t={t}
        />
      )}
    </div>
  );
}
