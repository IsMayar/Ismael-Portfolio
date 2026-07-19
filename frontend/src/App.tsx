import { Navigate, Route, Routes } from "react-router-dom";
import { AnalyticsTracker } from "./components/analytics/AnalyticsTracker";
import { AdminLayout } from "./components/admin/AdminLayout";
import { ProtectedRoute } from "./components/admin/ProtectedRoute";
import { BackToTop } from "./components/layout/BackToTop";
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
import { NotFoundPage } from "./pages/NotFoundPage";
import { ProjectCaseStudyPage } from "./pages/ProjectCaseStudyPage";

function PublicPortfolio() {
  return (
    <>
      <Navbar />
      <HomePage />
      <Footer />
      <BackToTop />
    </>
  );
}

function PublicCaseStudy() {
  return (
    <>
      <Navbar />
      <ProjectCaseStudyPage />
      <Footer />
      <BackToTop />
    </>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <AnalyticsTracker />
      <Routes>
        <Route element={<PublicPortfolio />} path="/" />
        <Route element={<PublicCaseStudy />} path="/projects/:slug" />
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
        <Route element={<NotFoundPage />} path="*" />
      </Routes>
    </div>
  );
}
