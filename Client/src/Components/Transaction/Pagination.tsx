import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch } from "../../Store/store";
import { setFilters } from "../../Store/Transaction/transactionSlice";
import { getFilters, getUser } from "../../Selectors/Selector";
import filterTransactions from "../../Store/Transaction/Actions/FilterTransactions";
import getTransactions from "../../Store/Transaction/Actions/GetTransactions";
import { TFunction } from "i18next";

export default function Pagination({
  t,
}: {
  t: TFunction<"translation", undefined>;
}) {
  const dispatch = useDispatch<AppDispatch>();
  const user = useSelector(getUser);

  const [curPage, setCurPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const filters = useSelector(getFilters);
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(5); // Default selection
  const [openAbove, setOpenAbove] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const options = [5, 10, 15];

  const handleSelect = (value: number) => {
    setSelected(value);
    dispatch(setFilters({ limit: value }));
    setIsOpen(false);
  };
  useEffect(() => {
    if (user?.id) {
      dispatch(getTransactions(user?.id))
        .unwrap()
        .then((data) => {
          setCurPage(data.currentPage);
          setTotalPages(data.totalPages);
        });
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
        .then((data) => {
          setCurPage(data.currentPage);
          setTotalPages(data.totalPages);
        });
    }
  }, [filters]);
  useEffect(() => {
    if (isOpen && dropdownRef.current) {
      const rect = dropdownRef.current.getBoundingClientRect();
      const spaceBelow = window.innerHeight - rect.bottom;
      const spaceAbove = rect.top;
      setOpenAbove(spaceBelow < 150 && spaceAbove > spaceBelow);
    }
  }, [isOpen]);
  return (
    <div>
      <div className="w-[97%] sticky h-[6%] ml-[2%] mt-[1%] flex justify-between">
        <div className="w-[17%] h-[37%] text-gray-500">
          {t("TRANSACTIONS.PAGE")} {totalPages === 0 ? 0 : curPage}{" "}
          {t("TRANSACTIONS.OF")} {totalPages}
        </div>
        <div className="w-[37%] h-[56%] flex gap-[1%] items-center">
          <div
            onClick={() => dispatch(setFilters({ page: 1 }))}
            className={`w-8 h-8 border cursor-pointer border-gray-100 rounded-full flex items-center justify-center font-medium ${
              curPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <ChevronsLeft strokeWidth={1} />
          </div>

          <div
            onClick={() => {
              if (curPage > 1) {
                dispatch(setFilters({ page: curPage - 1 }));
              }
            }}
            className={`w-8 h-8 border cursor-pointer border-gray-100 rounded-full flex items-center justify-center font-medium ${
              curPage === 1 ? "opacity-50 cursor-not-allowed" : ""
            }`}
          >
            <ChevronLeft strokeWidth={curPage === 1 ? "1" : "2"} />
          </div>

          {curPage > 2 && totalPages > 3 && (
            <div className="w-8 h-8 flex items-center justify-center font-medium">
              ...
            </div>
          )}

          {curPage > 1 && (
            <div
              onClick={() => dispatch(setFilters({ page: curPage - 1 }))}
              className="w-8 cursor-pointer h-8 border border-gray-100 rounded-full flex items-center justify-center font-medium text-gray-900"
            >
              {curPage - 1}
            </div>
          )}

          <div className="w-8 h-8 border border-gray-900 bg-gray-900 text-white rounded-full flex items-center justify-center font-medium">
            {curPage}
          </div>

          {curPage < totalPages && (
            <div
              onClick={() => dispatch(setFilters({ page: curPage + 1 }))}
              className="w-8 cursor-pointer h-8 border border-gray-100 rounded-full flex items-center justify-center font-medium text-gray-900"
            >
              {curPage + 1}
            </div>
          )}

          {curPage < totalPages - 1 && totalPages > 3 && (
            <div className="w-8 h-8 flex items-center justify-center font-medium">
              ...
            </div>
          )}

          <div
            onClick={() => {
              if (curPage < totalPages) {
                dispatch(setFilters({ page: curPage + 1 }));
              }
            }}
            className={`w-8 h-8 border cursor-pointer border-gray-100 rounded-full flex items-center justify-center font-medium ${
              curPage === totalPages || totalPages === 0
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            <ChevronRight
              strokeWidth={
                curPage === totalPages || totalPages === 0 ? "1" : "2"
              }
            />
          </div>
          <div
            onClick={() => dispatch(setFilters({ page: totalPages }))}
            className={`w-8 h-8 border cursor-pointer border-gray-100 rounded-full flex items-center justify-center font-medium ${
              curPage === totalPages || totalPages === 0
                ? "opacity-50 cursor-not-allowed"
                : ""
            }`}
          >
            <ChevronsRight strokeWidth={1} />
          </div>
        </div>

        <div className="w-[17%] h-[77%] text-gray-500">
          <div className="w-[73%] h-full border border-gray-100 rounded-md flex items-center justify-center">
            <div className="relative inline-block w-32" ref={dropdownRef}>
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex justify-between items-center w-full px-4 py-2 bg-white border border-gray-300 rounded-md shadow-sm text-gray-800 text-sm font-medium hover:bg-gray-100"
              >
                {selected} {t("TRANSACTIONS.PER_PAGE")}
                <ChevronDown size={16} />
              </button>
              {isOpen && (
                <div
                  className={`absolute w-full bg-white border border-gray-200 rounded-md shadow-lg z-10 ${
                    openAbove ? "bottom-full mb-1" : "top-full mt-1"
                  }`}
                >
                  {options.map((option) => (
                    <div
                      key={option}
                      onClick={() => handleSelect(option)}
                      className={`px-4 py-2 cursor-pointer text-sm hover:bg-gray-100 ${
                        selected === option ? "bg-gray-200 font-semibold" : ""
                      }`}
                    >
                      {option} {t("TRANSACTIONS.PER_PAGE")}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
