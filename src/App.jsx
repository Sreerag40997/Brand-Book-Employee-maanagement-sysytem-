import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Home from "./pages/Home/Home";
import EmployeeForm from "./components/EmployeeForm";
import EmployeeDetails from "./components/EmployeeDetails";

function App() {
  return (
    
    <Router>
      <Routes>


        <Route path="/" element={<Home />} />

        <Route path="/add-employee" element={<EmployeeForm />} />

        <Route path="/edit-employee/:id" element={<EmployeeForm />} />

        <Route path="/employee/:id" element={<EmployeeDetails />} />

      </Routes>
    </Router>
  );
}

export default App;
