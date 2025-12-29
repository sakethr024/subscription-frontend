import { BrowserRouter, Routes, Route, Navigate  } from "react-router-dom";
import EditSubscriptionPage from "./components/EditSubscriptionPage";
import SubscriptionTable from "./components/SubscriptionTable";
import CreateSubscriptionPage from "./components/CreateSubscriptionPage";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/subscriptions" />} />
        <Route path="/subscriptions" element={<SubscriptionTable />} />
        <Route path="/subscriptions/new" element={<CreateSubscriptionPage />} />
        <Route path="/subscriptions/:id" element={<EditSubscriptionPage />} />
      </Routes>
      <ToastContainer position="top-right" autoClose={2500} />
    </BrowserRouter>
  );
}

export default App;

