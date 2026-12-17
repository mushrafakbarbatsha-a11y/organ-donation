import { Route, Routes } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";
import RoleRoute from "./components/RoleRoute/RoleRoute";
import PublicLayout from "./layouts/PublicLayout";
import AboutPage from "./pages/AboutPage";
import AwarenessPage from "./pages/AwarenessPage";
import CampaignAdminPage from "./pages/CampaignAdminPage";
import CampaignDetailsPage from "./pages/CampaignDetailsPage";
import CampaignFormPage from "./pages/CampaignFormPage";
import CampaignsPage from "./pages/CampaignsPage";
import ComingSoonPage from "./pages/ComingSoonPage";
import DashboardPage from "./pages/DashboardPage";
import FaqPage from "./pages/FaqPage";
import ForgotPasswordPage from "./pages/ForgotPasswordPage";
import HomePage from "./pages/HomePage";
import HowWorksPage from "./pages/HowWorksPage";
import MythsPage from "./pages/MythsPage";
import NotFoundPage from "./pages/NotFoundPage";
import OfficialRegistrationPage from "./pages/OfficialRegistrationPage";
import PledgePage from "./pages/PledgePage";
import PledgeVerifyPage from "./pages/PledgeVerifyPage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import ResetPasswordPage from "./pages/ResetPasswordPage";
import TypesPage from "./pages/TypesPage";
import VerifyEmailPage from "./pages/VerifyEmailPage";
import VolunteerAdminPage from "./pages/VolunteerAdminPage";
import VolunteerCertificatePage from "./pages/VolunteerCertificatePage";
import VolunteerProfilePage from "./pages/VolunteerProfilePage";
import VolunteerRegistrationPage from "./pages/VolunteerRegistrationPage";
import "./styles/App.css";

function App() {
  return (
    <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="awareness" element={<AwarenessPage />} />
        <Route path="awareness/types" element={<TypesPage />} />
        <Route path="awareness/myths" element={<MythsPage />} />
        <Route path="awareness/faqs" element={<FaqPage />} />
        <Route path="how-donation-works" element={<HowWorksPage />} />
        <Route
          path="official-registration"
          element={<OfficialRegistrationPage />}
        />
        <Route path="pledge/verify/:code" element={<PledgeVerifyPage />} />
        <Route
          path="pledge"
          element={
            <ProtectedRoute>
              <PledgePage />
            </ProtectedRoute>
          }
        />
        <Route path="campaigns" element={<CampaignsPage />} />
        <Route
          path="campaigns/manage"
          element={
            <RoleRoute
              allowedRoles={["organization_admin", "platform_admin"]}
            >
              <CampaignAdminPage />
            </RoleRoute>
          }
        />
        <Route
          path="campaigns/create"
          element={
            <RoleRoute
              allowedRoles={["organization_admin", "platform_admin"]}
            >
              <CampaignFormPage />
            </RoleRoute>
          }
        />
        <Route
          path="campaigns/:id/edit"
          element={
            <RoleRoute
              allowedRoles={["organization_admin", "platform_admin"]}
            >
              <CampaignFormPage />
            </RoleRoute>
          }
        />
        <Route path="campaigns/:slug" element={<CampaignDetailsPage />} />
        <Route
          path="volunteer/register"
          element={
            <RoleRoute allowedRoles={["registered_user", "volunteer"]}>
              <VolunteerRegistrationPage />
            </RoleRoute>
          }
        />
        <Route
          path="volunteer/profile"
          element={
            <RoleRoute allowedRoles={["registered_user", "volunteer"]}>
              <VolunteerProfilePage />
            </RoleRoute>
          }
        />
        <Route
          path="volunteer/admin"
          element={
            <RoleRoute
              allowedRoles={["organization_admin", "platform_admin"]}
            >
              <VolunteerAdminPage />
            </RoleRoute>
          }
        />
        <Route
          path="volunteer/certificate"
          element={
            <RoleRoute allowedRoles={["volunteer"]}>
              <VolunteerCertificatePage />
            </RoleRoute>
          }
        />
        <Route path="directory" element={<ComingSoonPage />} />
        <Route path="login" element={<LoginPage />} />
        <Route path="register" element={<RegisterPage />} />
        <Route path="forgot-password" element={<ForgotPasswordPage />} />
        <Route path="reset-password" element={<ResetPasswordPage />} />
        <Route path="verify-email" element={<VerifyEmailPage />} />
        <Route
          path="dashboard"
          element={
            <ProtectedRoute>
              <DashboardPage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

export default App;
