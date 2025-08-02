import { Route, Routes } from "react-router-dom";
import Login from "./Components/Auth/Login";
import Register from "./Components/Auth/Register";
import Authentication from "./Components/Auth/Authentication";
import Sidebar from "./Components/Sidebar";
import Home from "./Components/Home";
import InvitePage from "./Pages/InvitePage";

function App() {
  const isLoggedIn = localStorage.getItem("token");
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/auth" element={<Authentication />} />
      <Route path="/verify" element={<Authentication />} />
      <Route
        path="/dashboard"
        element={isLoggedIn ? <Home /> : <>Login to continue</>}
      />
      <Route
        path="/home"
        element={isLoggedIn ? <Home /> : <>Login to continue</>}
      />
      <Route
        path="/recipients"
        element={isLoggedIn ? <Home /> : <>Login to continue</>}
      />
      <Route
        path="/transactions"
        element={isLoggedIn ? <Home /> : <>Login to continue</>}
      />
      <Route
        path="/budget"
        element={isLoggedIn ? <Home /> : <>Login to continue</>}
      />
      <Route
        path="/collaborations"
        element={isLoggedIn ? <Home /> : <>Login to continue</>}
      />
      <Route path="/" element={<Sidebar />} children={[]} />
      <Route path="/invite" element={<InvitePage />} />
    </Routes>
  );
}

export default App;
