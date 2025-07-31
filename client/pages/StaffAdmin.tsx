import { useState, useEffect } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";
import StaffAdminLayout from "../components/StaffAdminLayout";
import { canAccessSection } from "../utils/permissions";
import { Shield } from "lucide-react";

// Import all admin components
import AdminDashboardSummary from "../components/admin/AdminDashboardSummary";
import ContentManagement from "../components/admin/ContentManagement";
import StaticPages from "../components/admin/StaticPages";
import CategoryManagement from "../components/admin/CategoryManagement";
import CompletePropertyManagement from "../components/admin/CompletePropertyManagement";
import AdvertisementListingPackage from "../components/admin/AdvertisementListingPackage";
import PaymentTransactions from "../components/admin/PaymentTransactions";
import ManualPaymentApproval from "../components/admin/ManualPaymentApproval";
import BankTransferManagement from "../components/admin/BankTransferManagement";
import AllUsersManagement from "../components/AllUsersManagement";
import UserAnalytics from "../components/admin/UserAnalytics";
import SellerManagement from "../components/admin/SellerManagement";
import SellerVerificationFields from "../components/admin/SellerVerificationFields";
import SellerVerification from "../components/admin/SellerVerification";
import SellerReview from "../components/admin/SellerReview";
import SellerReviewReport from "../components/admin/SellerReviewReport";
import SliderManagement from "../components/admin/SliderManagement";
import FeatureSectionManagement from "../components/admin/FeatureSectionManagement";
import CountryManagement from "../components/admin/CountryManagement";
import StateManagement from "../components/admin/StateManagement";
import CityManagement from "../components/admin/CityManagement";
import AreaManagement from "../components/admin/AreaManagement";
import ReportReasonsManagement from "../components/admin/ReportReasonsManagement";
import UserReports from "../components/admin/UserReports";
import SendNotification from "../components/admin/SendNotification";
import CustomerManagement from "../components/admin/CustomerManagement";
import RoleManagement from "../components/admin/RoleManagement";
import StaffManagement from "../components/admin/StaffManagement";
import FooterManagement from "../components/admin/FooterManagement";
import BlogManagement from "../components/admin/BlogManagement";
import BlogList from "../components/admin/BlogList";
import FAQ from "../components/admin/FAQ";
import FAQList from "../components/admin/FAQList";
import WebUserQueries from "../components/admin/WebUserQueries";
import SystemStatus from "../components/admin/SystemStatus";
import LoginTestSuite from "../components/admin/LoginTestSuite";
import AdminSettings from "../components/admin/AdminSettings";
import SystemUpdate from "../components/admin/SystemUpdate";
import AuthDebug from "../components/AuthDebug";
import RoleDebug from "../components/admin/RoleDebug";
import PackageManagement from "../components/admin/PackageManagement";
import FeatureAdvertisementPackage from "../components/admin/FeatureAdvertisementPackage";
import AdManagement from "../components/admin/AdManagement";
import AdRequested from "../components/admin/AdRequested";
import PendingApprovals from "../components/admin/PendingApprovals";
import PremiumListingApprovals from "../components/admin/PremiumListingApprovals";
import AdTips from "../components/admin/AdTips";
import CustomFieldsManagement from "../components/admin/CustomFieldsManagement";

export default function StaffAdmin() {
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [activeSection, setActiveSection] = useState("dashboard");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate("/staff/login");
      return;
    }

    // Check if user is staff or admin
    if (user?.userType !== "staff" && user?.userType !== "admin") {
      navigate("/staff/login");
      return;
    }

    setLoading(false);
  }, [isAuthenticated, user, navigate]);

  const renderContent = () => {
    // Check if user has permission to access this section
    if (!canAccessSection(user?.role || "admin", activeSection)) {
      return (
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-red-500" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Access Denied</h3>
            <p className="text-gray-600">You don't have permission to access this section.</p>
          </div>
        </div>
      );
    }

    switch (activeSection) {
      case "dashboard":
        return <AdminDashboardSummary />;
      
      // Page Management
      case "content-management":
        return <ContentManagement />;
      case "static-pages":
        return <StaticPages />;
      case "pages":
        return <StaticPages />;
      
      // Advertisement Management  
      case "ads-listing":
        return <CompletePropertyManagement />;
      case "categories":
        return <CategoryManagement />;
      case "custom-fields":
        return <CustomFieldsManagement />;
      case "ad-management":
        return <AdManagement />;
      case "ad-requested":
        return <AdRequested />;
      case "pending-approval":
        return <PendingApprovals />;
      case "premium-approvals":
        return <PremiumListingApprovals />;
      case "ad-tips":
        return <AdTips />;
      
      // Package Management
      case "package-management":
        return <PackageManagement />;
      case "listing-package":
        return <AdvertisementListingPackage />;
      case "feature-package":
        return <FeatureAdvertisementPackage />;
      
      // Payment Management
      case "transactions":
        return <PaymentTransactions />;
      case "manual-payment-approval":
        return <ManualPaymentApproval />;
      case "bank-transfer":
        return <BankTransferManagement />;
      
      // User Management
      case "all-users":
        return <AllUsersManagement />;
      case "user-analytics":
        return <UserAnalytics />;
      
      // Seller Management
      case "seller-management":
        return <SellerManagement />;
      case "verification-fields":
        return <SellerVerificationFields />;
      case "seller-verification":
        return <SellerVerification />;
      case "seller-review":
        return <SellerReview />;
      case "seller-review-report":
        return <SellerReviewReport />;
      
      // Home Screen Management
      case "slider":
        return <SliderManagement />;
      case "feature-section":
        return <FeatureSectionManagement />;
      
      // Location Management
      case "countries":
        return <CountryManagement />;
      case "states":
        return <StateManagement />;
      case "cities":
        return <CityManagement />;
      case "areas":
        return <AreaManagement />;
      
      // Reports Management
      case "report-reasons":
        return <ReportReasonsManagement />;
      case "user-reports":
        return <UserReports />;
      
      // Promotional Management
      case "send-notification":
        return <SendNotification />;
      case "customers":
        return <CustomerManagement />;
      
      // Staff Management
      case "role":
        return <RoleManagement />;
      case "staff-management":
        return <StaffManagement />;
      
      // Content Management
      case "footer-management":
        return <FooterManagement />;
      case "blog-management":
        return <BlogManagement />;
      case "blogs":
        return <BlogList />;
      case "faq":
        return <FAQ />;
      case "faqs":
        return <FAQList />;
      case "web-queries":
        return <WebUserQueries />;
      
      // System Settings
      case "system-status":
        return <SystemStatus />;
      case "login-test":
        return <LoginTestSuite />;
      case "settings":
        return <AdminSettings />;
      case "system-update":
        return <SystemUpdate />;
      case "auth-debug":
        return <AuthDebug />;
      case "role-debug":
        return <RoleDebug />;

      default:
        return <AdminDashboardSummary />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-8 h-8 border-2 border-[#C70000] border-t-transparent rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600">Loading admin panel...</p>
        </div>
      </div>
    );
  }

  return (
    <StaffAdminLayout
      activeSection={activeSection}
      onSectionChange={setActiveSection}
    >
      {renderContent()}
    </StaffAdminLayout>
  );
}
