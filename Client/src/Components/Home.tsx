import Sidebar from "./Sidebar";
import Recipients from "../Pages/Recipients";
import { useLocation } from "react-router-dom";
import Transactions from "../Pages/Transactions";
import Dashboard from "../Pages/Dashboard";
import Budget from "../Pages/Budget";
import Collaboration from "../Pages/Collaboration";
export default function Home() {
  const location = useLocation();
  const curPage = location.pathname.substring(1);
  let Page;
  switch (curPage) {
    case "recipients":
      Page = Recipients;
      break;
    case "transactions":
      Page = Transactions;
      break;
    case "dashboard":
      Page = Dashboard
      break;
    case "budget":
      Page = Budget
      break
    case "collaborations":
      Page = Collaboration
      break;
    default:
      Page = () => <div>Page not found</div>;
  }
  return (
    <div className="flex flex-row">
      <Sidebar />
      <Page />
    </div>
  );
}
