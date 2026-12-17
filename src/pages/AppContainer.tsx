import { lazy, Suspense, useEffect } from "react";
import { lazyRoute } from "../lib/lazy-route";
import { Route, Routes } from "react-router-dom";
import { Box, Portal, useMediaQuery } from "@mui/material";

import ProtectedRoute from "../features/app/components/AppProtectedRoute";
import useLayoutStore from "../stores/layout-store";
import useLanguageStore from "../stores/language-store";
import useAuthenticationStore from "../stores/auth-store";
import AppSnackbar from "../features/app/components/AppSnackbar";
import SuspenseFallback from "../components/SuspenseFallback";
import { LANGUAGE } from "../constants/language-constants";

const Login = lazy(() => import("../features/authentication/components/Login"));
const App = lazy(() => import("../features/app/components/App"));
const AppLayout = lazy(() => import("../features/app/components/AppLayout"));
const DashboardScreen = lazyRoute(() => import("../features/dashboard/components/DashboardScreen"));
const UserListScreen = lazyRoute(() => import("../features/users/components/UserListScreen"));
const UserAnalyticsScreen = lazyRoute(() => import("../features/users/components/UserAnalyticsScreen"));
const EditUserScreen = lazyRoute(() => import("../features/users/components/EditUserScreen"));
const UserPointsScreen = lazyRoute(() => import("../features/users/components/UserPointsScreen"));
const UserProfileScreen = lazyRoute(() => import("../features/users/components/UserProfileScreen"));
const ChargeManagementScreen = lazyRoute(() => import("../features/charge-management/components/ChargeManagementScreen"));
const StationFormScreen = lazyRoute(() => import("../features/charge-management/components/StationFormScreen"));
const StationMediaScreen = lazyRoute(() => import("../features/charge-management/components/StationMediaScreen"));
const StationProfileScreen = lazyRoute(() => import("../features/charge-management/components/StationProfileScreen"));
const StationsRequestScreen = lazyRoute(() => import("../features/charge-management/components/StationsRequestScreen"));
const StationStatisticsScreen = lazyRoute(() => import("../features/charge-management/components/StationStatisticsScreen"));
const ChargerBrandsScreen = lazyRoute(() => import("../features/charge-management/components/ChargerBrandsScreen"));
const CableConnectScreen = lazyRoute(() => import("../features/ocpp/components/CableConnectScreen"));
const StationCableConnectScreen = lazyRoute(() => import("../features/ocpp/components/StationCableConnectScreen"));
const ConnectPaymentsScreen = lazyRoute(() => import("../features/ocpp/components/payments/ConnectPaymentsScreen"));
const ChargingSessionsScreen = lazyRoute(() => import("../features/ocpp/components/live-charging/ChargingSessionsScreen"));
const ChargingSessionDetailScreen = lazyRoute(() => import("../features/ocpp/components/live-charging/ChargingSessionDetailScreen"));
const PlugReportsScreen = lazyRoute(() => import("../features/ocpp/components/live-charging/PlugReportsScreen"));
const LiveChargingSettingsScreen = lazyRoute(() => import("../features/ocpp/components/live-charging/LiveChargingSettingsScreen"));
const PriceAlertsScreen = lazyRoute(() => import("../features/pricing/components/PriceAlertsScreen"));
const ComplaintsScreen = lazyRoute(() => import("../features/complaints/components/ComplaintsScreen"));
const BannersScreen = lazyRoute(() => import("../features/system/components/BannersScreen"));
const PublicHolidaysScreen = lazyRoute(() => import("../features/workers/components/PublicHolidaysScreen"));
const WelcomeMessagesScreen = lazyRoute(() => import("../features/announcements/components/WelcomeMessagesScreen"));
const ViewImageReviewScreen = lazyRoute(() => import("../features/charge-management/components/ViewImageReviewScreen"));
const NearestPreviewScreen = lazyRoute(() => import("../features/charge-management/components/NearestPreviewScreen"));
const CampaignsScreen = lazyRoute(() => import("../features/campaigns/components/CampaignsScreen"));
const RenewalsScreen = lazyRoute(() => import("../features/subscriptions/components/RenewalsScreen"));
const PartnerAdoptionScreen = lazyRoute(
  () => import("../features/partner-adoption/components/PartnerAdoptionScreen")
);
const LoyaltyBoostsScreen = lazyRoute(() => import("../features/loyalty/components/LoyaltyBoostsScreen"));
const AppVersionsScreen = lazyRoute(() => import("../features/system/components/AppVersionsScreen"));
const CarDatabaseScreen = lazyRoute(() => import("../features/system/components/CarDatabaseScreen"));
const SendNotificationScreen = lazyRoute(() => import("../features/notifications/components/SendNotificationScreen"));
const NotificationTemplatesScreen = lazyRoute(() => import("../features/notifications/components/NotificationTemplatesScreen"));
const ReceiptGeneratorScreen = lazyRoute(() => import("../features/receipts/components/ReceiptGeneratorScreen"));
const EmergencyServicesScreen = lazyRoute(() => import("../features/system/components/EmergencyServicesScreen"));
const ServiceCategoriesScreen = lazyRoute(() => import("../features/service-providers/components/ServiceCategoriesScreen"));
const ServiceProvidersScreen = lazyRoute(() => import("../features/service-providers/components/ServiceProvidersScreen"));
const AddServiceProviderScreen = lazyRoute(() => import("../features/service-providers/components/AddServiceProviderScreen"));
const ServiceProviderProfileScreen = lazyRoute(() => import("../features/service-providers/components/ServiceProviderProfileScreen"));
const ConversionRatesScreen = lazyRoute(() => import("../features/offers/components/ConversionRatesScreen"));
const PendingOffersScreen = lazyRoute(() => import("../features/offers/components/PendingOffersScreen"));
const ActiveOffersScreen = lazyRoute(() => import("../features/offers/components/ActiveOffersScreen"));
const OffersScreen = lazyRoute(() => import("../features/offers/components/OffersScreen"));
const TransactionsScreen = lazyRoute(() => import("../features/offers/components/TransactionsScreen"));
const SettlementsScreen = lazyRoute(() => import("../features/offers/components/SettlementsScreen"));
const ProviderSettlementsScreen = lazyRoute(() => import("../features/offers/components/ProviderSettlementsScreen"));
const PartnersScreen = lazyRoute(() => import("../features/partners/components/PartnersScreen"));
const AddPartnerScreen = lazyRoute(() => import("../features/partners/components/AddPartnerScreen"));
const SocialMediaPlatformsScreen = lazyRoute(() => import("../features/social-media/components/SocialMediaPlatformsScreen"));
const LoyaltyManagementScreen = lazyRoute(() => import("../features/loyalty/components/LoyaltyManagementScreen"));
const RedemptionsScreen = lazyRoute(() => import("../features/loyalty/components/RedemptionsScreen"));
const PointAdjustmentsScreen = lazyRoute(() => import("../features/loyalty/components/PointAdjustmentsScreen"));
const LeaderboardScreen = lazyRoute(() => import("../features/loyalty/components/LeaderboardScreen"));
const LoyaltyDashboardScreen = lazyRoute(() => import("../features/loyalty/components/LoyaltyDashboardScreen"));
const BlockUsersScreen = lazyRoute(() => import("../features/loyalty/components/BlockUsersScreen"));
const BulkAwardScreen = lazyRoute(() => import("../features/loyalty/components/BulkAwardScreen"));
const PointsLedgerScreen = lazyRoute(() => import("../features/loyalty/components/PointsLedgerScreen"));
const FlaggedActivityScreen = lazyRoute(() => import("../features/loyalty/components/FlaggedActivityScreen"));
const TermsScreen = lazyRoute(() => import("../features/terms/components/TermsScreen"));
// Sprint 5 — rewards & partner billing
const GiftsScreen = lazyRoute(() => import("../features/gifts/components/GiftsScreen"));
const GiftOrdersScreen = lazyRoute(() => import("../features/gifts/components/GiftOrdersScreen"));
const PromosScreen = lazyRoute(() => import("../features/promos/components/PromosScreen"));
const PromoCampaignScreen = lazyRoute(() => import("../features/promos/components/PromoCampaignScreen"));
const PlansScreen = lazyRoute(() => import("../features/billing/components/PlansScreen"));
const PlanFormScreen = lazyRoute(() => import("../features/billing/components/PlanFormScreen"));
const FeatureMatrixScreen = lazyRoute(() => import("../features/billing/components/FeatureMatrixScreen"));
const UpgradeRequestsScreen = lazyRoute(() => import("../features/billing/components/UpgradeRequestsScreen"));
const BillingAlertsScreen = lazyRoute(() => import("../features/billing/components/BillingAlertsScreen"));
const NotFound = lazy(() => import("../components/NotFound"));

function AppContainer() {
  const smallScreen = useMediaQuery(
    (theme: any) => theme.breakpoints.down("md"),
    {
      noSsr: true,
    }
  );

  const toggleSmallScreen = useLayoutStore((state) => state.toggleSmallScreen);
  const user = useAuthenticationStore((state) => state.user);
  const language = useLanguageStore((state) => state.language);

  useEffect(() => {
    toggleSmallScreen(smallScreen);
  }, [toggleSmallScreen, smallScreen]);

  useEffect(() => {
    document.body.setAttribute("dir", language === LANGUAGE.AR ? "rtl" : "ltr");
  }, [language]);

  return (
    <Box height="100vh">
      <Suspense fallback={<SuspenseFallback />}>
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <DashboardScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charge-management"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ChargeManagementScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charge-management/add"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationFormScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charge-management/edit/:id"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationFormScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charge-management/:id/media"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationMediaScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charge-management/:id"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationProfileScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cable-connect"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <CableConnectScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cable-connect/payments"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ConnectPaymentsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cable-connect/settings"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <LiveChargingSettingsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charging-sessions"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ChargingSessionsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charging-sessions/:sessionId"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ChargingSessionDetailScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/plug-reports"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PlugReportsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/cable-connect/stations/:stationId"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationCableConnectScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/price-alerts"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PriceAlertsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/stations-request"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationsRequestScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/station-statistics"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <StationStatisticsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/charger-brands"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ChargerBrandsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/complaints"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ComplaintsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <UserListScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/user-analytics"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <UserAnalyticsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:id/edit"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <EditUserScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:id/points"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <UserPointsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/users/:id"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <UserProfileScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/car-management"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <CarDatabaseScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/banners"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <BannersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/public-holidays"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PublicHolidaysScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/welcome-messages"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <WelcomeMessagesScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/view-image-review"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ViewImageReviewScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/nearest-preview"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <NearestPreviewScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/campaigns"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <CampaignsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/subscriptions"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <RenewalsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/partner-adoption"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PartnerAdoptionScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-boosts"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <LoyaltyBoostsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/app-versions"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <AppVersionsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/terms-conditions"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <TermsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/send-notification"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <SendNotificationScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/notification-templates"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <NotificationTemplatesScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/receipts"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ReceiptGeneratorScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/emergency-services"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <EmergencyServicesScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/service-categories"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ServiceCategoriesScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/service-providers"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ServiceProvidersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/service-providers/add"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <AddServiceProviderScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/service-providers/:id"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ServiceProviderProfileScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/conversion-rates"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ConversionRatesScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/offers"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <OffersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/pending-offers"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <OffersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/active-offers"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <OffersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/transactions"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <TransactionsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/settlements"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <SettlementsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/provider-settlements"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <ProviderSettlementsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/partners"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PartnersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/add-partner"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <AddPartnerScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/social-media-platforms"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <SocialMediaPlatformsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-management"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <LoyaltyManagementScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/redemptions"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <RedemptionsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/point-adjustments"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PointAdjustmentsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-leaderboard"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <LeaderboardScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-dashboard"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <LoyaltyDashboardScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/block-users"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <BlockUsersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-bulk-award"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <BulkAwardScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-ledger"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PointsLedgerScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/loyalty-flagged"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <FlaggedActivityScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          {/* Sprint 5 — rewards & partner billing */}
          <Route
            path="/cable-gifts"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <GiftsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/gift-orders"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <GiftOrdersScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/promos"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PromosScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/promos/:id"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PromoCampaignScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/plans"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PlansScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/plans/:id"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <PlanFormScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/feature-matrix"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <FeatureMatrixScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/upgrade-requests"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <UpgradeRequestsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/billing/alerts"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <AppLayout>
                  <BillingAlertsScreen />
                </AppLayout>
              </ProtectedRoute>
            }
          />
          <Route
            path="/map"
            element={
              <ProtectedRoute isAllowed={!!user}>
                <App />
              </ProtectedRoute>
            }
          />
          <Route path="/login" element={<Login />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Portal>
          <AppSnackbar />
        </Portal>
      </Suspense>
    </Box>
  );
}

export default AppContainer;
