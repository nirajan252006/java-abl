import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "../pages/auth/Login";
import ProtectedRoute from "../components/ProtectedRoute";

// Admin pages
import AdminDashboard from "../pages/admin/Dashboard";
import AdminMedicines from "../pages/admin/Medicines";
import AdminCategories from "../pages/admin/Categories";
import AdminSuppliers from "../pages/admin/Suppliers";
import AdminPurchases from "../pages/admin/Purchases";
import AdminReports from "../pages/admin/Reports";
import AdminNotifications from "../pages/admin/Notifications";

/* -------- CUSTOMER -------- */
import CustomerDashboard from "../pages/customer/Dashboard";
import CustomerMedicines from "../pages/customer/Medicines";
import CustomerCart from "../pages/customer/Cart";
import CustomerOrders from "../pages/customer/Orders";
import CustomerPrescriptions from "../pages/customer/Prescriptions";
import CustomerNotifications from "../pages/customer/Notifications";
// Staff pages
import StaffDashboard from "../pages/staff/Dashboard";
import StaffMedicines from "../pages/staff/Medicines";
import StaffSales from "../pages/staff/SalesPOS";
import StaffNotifications from "../pages/staff/Notifications";
import StaffCustomers from "../pages/staff/Customers";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        {/* ADMIN */}
        <Route
          path="/admin/dashboard"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/medicines"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminMedicines />
            </ProtectedRoute>
          }
        />
        <Route
          path="/admin/categories"
          element={
            <ProtectedRoute role="ADMIN">
              <AdminCategories />
            </ProtectedRoute>
          }
        />
        <Route
  path="/admin/suppliers"
  element={
    <ProtectedRoute role="ADMIN">
      <AdminSuppliers />
    </ProtectedRoute>
  }
/>

            <Route
  path="/admin/purchases"
  element={
    <ProtectedRoute role="ADMIN">
      <AdminPurchases />
    </ProtectedRoute>
  }
/>


<Route
  path="/admin/reports"
  element={
    <ProtectedRoute role="ADMIN">
      <AdminReports />
    </ProtectedRoute>
  }
/>

<Route
  path="/admin/notifications"
  element={
    <ProtectedRoute role="ADMIN">
      <AdminNotifications />
    </ProtectedRoute>
  }
/>




        {/* PHARMACIST */}
      

        <Route path="/customer/dashboard" element={<CustomerDashboard />} />
<Route path="/customer/medicines" element={<CustomerMedicines />} />
<Route path="/customer/cart" element={<CustomerCart />} />
<Route path="/customer/orders" element={<CustomerOrders />} />
<Route path="/customer/prescriptions" element={<CustomerPrescriptions />} />
<Route path="/customer/notifications" element={<CustomerNotifications />} />

        {/* STAFF */}
        <Route
          path="/staff/dashboard"
          element={
            <ProtectedRoute role="STAFF">
              <StaffDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff/medicines"
          element={
            <ProtectedRoute role="STAFF">
              <StaffMedicines />
            </ProtectedRoute>
          }
        />
        <Route
          path="/staff/sales"
          element={
            <ProtectedRoute role="STAFF">
              <StaffSales />
            </ProtectedRoute>
          }
        />

        <Route
  path="/staff/notifications"
  element={
    <ProtectedRoute role="STAFF">
      <StaffNotifications />
    </ProtectedRoute>
  }
/>

<Route
  path="/staff/customers"
  element={
    <ProtectedRoute role="STAFF">
      <StaffCustomers />
    </ProtectedRoute>
  }
/>


      </Routes>
    </BrowserRouter>
  );
}
