import React from "react";
import { Header } from "./header";
import { Footer } from "./footer";
import { Outlet } from "react-router-dom";

export const MainLayout = () => (
  <div className="flex flex-col min-h-screen">
    <Header />

    <main className="flex-1">
      <Outlet />
    </main>

    <Footer />
  </div>
);
