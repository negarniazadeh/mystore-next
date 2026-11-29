import React from "react";
import Layout from "@/components/Layout";

interface StoreLayoutProps {
  children: React.ReactNode;
}

function StoreLayout({ children }: StoreLayoutProps) {
  return <Layout>{children}</Layout>;
}

export default StoreLayout;
