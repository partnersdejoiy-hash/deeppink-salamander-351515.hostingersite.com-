import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppSettingsProvider } from "@/context/AppSettings";
import { SettingsPanel } from "@/components/shared/SettingsPanel";

import Home from "@/pages/home";
import Marketplace from "@/pages/marketplace";
import Services from "@/pages/services";
import Sellers from "@/pages/sellers";
import Library from "@/pages/library";
import Express from "@/pages/express";
import HelpCenter from "@/pages/help";
import BecomeSeller from "@/pages/become-seller";
import SellerDashboard from "@/pages/seller-dashboard";
import ProductsDashboard from "@/pages/seller-dashboard/products";
import StaffDashboard from "@/pages/seller-dashboard/staff";
import OrdersDashboard from "@/pages/seller-dashboard/orders";
import SettingsDashboard from "@/pages/seller-dashboard/settings";
import TrainingCenter from "@/pages/training";
import ResourcesPage from "@/pages/resources";
import MessagesPage from "@/pages/messages";
import CustomerLogin from "@/pages/login";
import SellerLogin from "@/pages/seller-login";
import AdminPortal from "@/pages/admin";
import TrackOrder from "@/pages/track-order";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/marketplace" component={Marketplace} />
      <Route path="/services" component={Services} />
      <Route path="/sellers" component={Sellers} />
      <Route path="/library" component={Library} />
      <Route path="/express" component={Express} />
      <Route path="/help" component={HelpCenter} />
      <Route path="/become-seller" component={BecomeSeller} />
      <Route path="/seller-dashboard" component={SellerDashboard} />
      <Route path="/seller-dashboard/products" component={ProductsDashboard} />
      <Route path="/seller-dashboard/orders" component={OrdersDashboard} />
      <Route path="/seller-dashboard/staff" component={StaffDashboard} />
      <Route path="/seller-dashboard/settings" component={SettingsDashboard} />
      <Route path="/training" component={TrainingCenter} />
      <Route path="/resources" component={ResourcesPage} />
      <Route path="/messages" component={MessagesPage} />
      <Route path="/track-order" component={TrackOrder} />
      <Route path="/login" component={CustomerLogin} />
      <Route path="/seller-login" component={SellerLogin} />
      <Route path="/admin" component={AdminPortal} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <AppSettingsProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
            <SettingsPanel />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </AppSettingsProvider>
  );
}

export default App;
