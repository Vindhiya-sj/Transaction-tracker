import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import RegisterPage from "./Register";
import LoginPage from "./login";
import Dashboard from "./Dashboard";
import AddTransaction from "./AddTransaction";
import EditTransaction from "./Edittransaction";
import Profile from "./Profile";
import ForgotPassword from "./forgotpassword1";
import ResetPassword from "./ResetPassword";
import AdminLoginPage from "./admindashboard";
import AdminDashboard from "./dashboardadmin";
function App() {

  const token = localStorage.getItem("token");

  return (


    <Routes>

      <Route path="/" element={<RegisterPage />} />

      <Route path="/login" element={<LoginPage />} />

      <Route path="/dashboard" element={<Dashboard />} />
      <Route
        path="/addtransaction"
        element={<AddTransaction />}
      />
      <Route
        path="/edit/:_id"
        element={<EditTransaction />}
      />
      <Route
        path="/profile"
        element={<Profile />}
      />
      <Route
        path="/forgot-password"
        element={<ForgotPassword />}
      />
      <Route
        path="/reset-password"
        element={<ResetPassword />}
      />
       <Route path="/admin" element={<AdminLoginPage />} />
       <Route path="/admin/dashboard" element={<AdminDashboard />} />

      <Route
        path="*"
        element={<Navigate to="/login" />}

      />
    </Routes>
    


  );
}

export default App;