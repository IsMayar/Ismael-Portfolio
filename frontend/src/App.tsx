import { Navigate, Route, Routes } from "react-router-dom";
import { AdminLayout } from "./components/admin/AdminLayout";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import { Footer } from "./components/layout/Footer";
import { Navbar } from "./components/layout/Navbar";
import { AdminDashboardPage } from "./pages/AdminDashboardPage";
import { AdminExperiencePage } from "./pages/AdminExperiencePage";
import { AdminLoginPage } from "./pages/AdminLoginPage";
import { AdminMessagesPage } from "./pages/AdminMessagesPage";
import { AdminProjectsPage } from "./pages/AdminProjectsPage";
import { AdminResumePage } from "./pages/AdminResumePage";
import { AdminServicesPage } from "./pages/AdminServicesPage";
import { AdminSettingsPage } from "./pages/AdminSettingsPage";
import { AdminSkillsPage } from "./pages/AdminSkillsPage";
import { HomePage } from "./pages/HomePage";

function PublicPortfolio() {
  return (
    <>
      <Navbar />
      <HomePage />
      <Footer />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Routes>
        <Route element={<PublicPortfolio />} path="/" />
        <Route element={<AdminLoginPage />} path="/admin/login" />
        <Route element={<ProtectedRoute />}>
          <Route element={<AdminLayout />}>
            <Route element={<Navigate replace to="/admin/dashboard" />} path="/admin" />
            <Route element={<AdminDashboardPage />} path="/admin/dashboard" />
            <Route element={<AdminMessagesPage />} path="/admin/messages" />
            <Route element={<AdminProjectsPage />} path="/admin/projects" />
            <Route element={<AdminSkillsPage />} path="/admin/skills" />
            <Route element={<AdminServicesPage />} path="/admin/services" />
            <Route element={<AdminExperiencePage />} path="/admin/experience" />
            <Route element={<AdminResumePage />} path="/admin/resume" />
            <Route element={<AdminSettingsPage />} path="/admin/settings" />
          </Route>
        </Route>
        <Route element={<Navigate replace to="/" />} path="*" />
      </Routes>
    </div>
  );
}
