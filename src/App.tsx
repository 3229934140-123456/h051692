import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "@/pages/Home";
import AppLayout from "@/components/layout/AppLayout";
import DashboardPage from "@/pages/Dashboard/DashboardPage";
import WorksPage from "@/pages/Works/WorksPage";
import WorksUploadPage from "@/pages/Works/WorksUploadPage";
import WorkDetailPage from "@/pages/Works/WorkDetailPage";
import RevenuePage from "@/pages/Revenue/RevenuePage";
import RevenuePlatformsPage from "@/pages/Revenue/RevenuePlatformsPage";
import RevenueSplitsPage from "@/pages/Revenue/RevenueSplitsPage";
import LicensesPage from "@/pages/Licenses/LicensesPage";
import LicenseNewPage from "@/pages/Licenses/LicenseNewPage";
import ProfilePage from "@/pages/Profile/ProfilePage";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/home" element={<Home />} />
        <Route element={<AppLayout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/works" element={<Navigate to="/works/list" replace />} />
          <Route path="/works/list" element={<WorksPage />} />
          <Route path="/works/upload" element={<WorksUploadPage />} />
          <Route path="/works/:id" element={<WorkDetailPage />} />
          <Route path="/revenue" element={<RevenuePage />} />
          <Route path="/revenue/platforms" element={<RevenuePlatformsPage />} />
          <Route path="/revenue/splits" element={<RevenueSplitsPage />} />
          <Route path="/licenses" element={<LicensesPage />} />
          <Route path="/licenses/new" element={<LicenseNewPage />} />
          <Route path="/profile" element={<ProfilePage />} />
        </Route>
      </Routes>
    </Router>
  );
}
