import type { ReactNode } from "react";
import { AdSlotPosition } from "../../types";
import AdSlot from "../AdSlot/AdSlot";
import Footer from "./Footer";
import Header from "./Header";
import Sidebar from "./Sidebar";

interface LayoutProps {
  children: ReactNode;
  withSidebar?: boolean;
  fullWidth?: boolean;
}

export default function Layout({
  children,
  withSidebar = true,
  fullWidth = false,
}: LayoutProps) {
  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      {/* Header Ad */}
      <AdSlot
        position={AdSlotPosition.Header}
        className="bg-muted/40 border-b border-border flex justify-center py-2"
      />

      <main className="flex-1 w-full">
        {fullWidth ? (
          <div className="w-full">{children}</div>
        ) : (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {withSidebar ? (
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 xl:gap-12">
                <div className="min-w-0">{children}</div>
                <div className="hidden lg:block">
                  <div className="sticky top-24">
                    <Sidebar />
                  </div>
                </div>
              </div>
            ) : (
              children
            )}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
