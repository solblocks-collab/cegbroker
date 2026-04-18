"use client";

import { useState, useEffect } from "react";
import LoginScreen from "@/components/dashboard/LoginScreen";
import DashboardHeader from "@/components/dashboard/DashboardHeader";
import QuickStats from "@/components/dashboard/QuickStats";
import DealMarketplace from "@/components/dashboard/DealMarketplace";
import HotAreas from "@/components/dashboard/HotAreas";
import CommissionTracker from "@/components/dashboard/CommissionTracker";
import InvestmentStrategies from "@/components/dashboard/InvestmentStrategies";
import SalesToolkit from "@/components/dashboard/SalesToolkit";
import WeeklyInsights from "@/components/dashboard/WeeklyInsights";

export default function Dashboard() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [loading, setLoading] = useState(true);
  const [brokerName, setBrokerName] = useState("");

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("ceg_broker_logged_in");
    const name = localStorage.getItem("ceg_broker_name");
    if (isLoggedIn === "true") {
      setLoggedIn(true);
      if (name) setBrokerName(name);
    }
    setLoading(false);
  }, []);

  const handleLogin = (name: string) => {
    localStorage.setItem("ceg_broker_logged_in", "true");
    localStorage.setItem("ceg_broker_name", name);
    setBrokerName(name);
    setLoggedIn(true);
  };

  if (loading) return <div style={{ background: "#f8f8f8", minHeight: "100vh" }} />;
  if (!loggedIn) return <LoginScreen onLogin={handleLogin} />;

  return (
    <div style={{ background: "#f8f8f8", minHeight: "100vh", paddingTop: 80 }}>
      <DashboardHeader brokerName={brokerName} />
      <div style={{ maxWidth: 1280, margin: "0 auto", padding: "32px 24px" }}>
        <QuickStats />
        <DealMarketplace />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" style={{ marginBottom: 32 }}>
          <HotAreas />
          <CommissionTracker />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8" style={{ marginBottom: 32 }}>
          <InvestmentStrategies />
          <SalesToolkit />
        </div>
        <WeeklyInsights />
      </div>
    </div>
  );
}
