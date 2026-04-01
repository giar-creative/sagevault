import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { UserProvider } from "@/context/UserContext";
import NotFound from "@/pages/not-found";
import { SagevaultLight } from "@/pages/SagevaultLight";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import DashboardPage from "@/pages/dashboard/DashboardPage";
import TransactionsPage from "@/pages/dashboard/TransactionsPage";
import MyCardsPage from "@/pages/dashboard/MyCardsPage";
import PaymentsPage from "@/pages/dashboard/PaymentsPage";
import SettingsPage from "@/pages/dashboard/SettingsPage";
import ProfilePage from "@/pages/dashboard/ProfilePage";
import NotificationsPage from "@/pages/dashboard/NotificationsPage";

function Router() {
  return (
    <Switch>
      <Route path="/" component={SagevaultLight} />
      <Route path="/login" component={LoginPage} />
      <Route path="/signup" component={SignupPage} />
      <Route path="/dashboard" component={DashboardPage} />
      <Route path="/dashboard/transactions" component={TransactionsPage} />
      <Route path="/dashboard/cards" component={MyCardsPage} />
      <Route path="/dashboard/payments" component={PaymentsPage} />
      <Route path="/dashboard/settings" component={SettingsPage} />
      <Route path="/dashboard/profile" component={ProfilePage} />
      <Route path="/dashboard/notifications" component={NotificationsPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <TooltipProvider>
          <Toaster />
          <Router />
        </TooltipProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
