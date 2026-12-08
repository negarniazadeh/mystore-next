import React from "react";
import Layout from "@/components/Layout";

interface StoreLayoutProps {
  children: React.ReactNode;
}

function StoreLayout({ children }: StoreLayoutProps) {
  return (
    <div className="store-theme min-h-screen">
      <Layout>{children}</Layout>
    </div>
  );
}

export default StoreLayout;
