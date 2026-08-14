import { useEffect, useState } from "react";
import { Capacitor } from "@capacitor/core";
import { RouterProvider } from "react-router";

import { AuthProvider } from "@/app/contexts/auth/Provider";
import { BreakpointProvider } from "@/app/contexts/breakpoint/Provider";
import { LocaleProvider } from "@/app/contexts/locale/Provider";
import { SidebarProvider } from "@/app/contexts/sidebar/Provider";
import { ThemeProvider } from "@/app/contexts/theme/Provider";
import router from "./app/router/router";

function App() {
  const isNativeApp = Capacitor.isNativePlatform();

  const [showSplash, setShowSplash] = useState(isNativeApp);

  useEffect(() => {
    // Never show the splash on the web version
    if (!isNativeApp) {
      setShowSplash(false);
      return;
    }

    // Preload the splash image before displaying it
    const image = new Image();

    image.src = "/splash.png";

    image.onload = () => {
      // Show the React splash for 3 seconds
      const timer = setTimeout(() => {
        setShowSplash(false);
      }, 3000);

      return () => clearTimeout(timer);
    };

    // Safety fallback if image loading fails
    image.onerror = () => {
      setShowSplash(false);
    };
  }, [isNativeApp]);

  // Only the Android/mobile app gets this splash
  if (isNativeApp && showSplash) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "#ffffff",
          overflow: "hidden",
        }}
      >
        <img
          src="/splash.png"
          alt="AutoBook"
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            display: "block",
          }}
        />
      </div>
    );
  }

  return (
    <AuthProvider>
      <ThemeProvider>
        <LocaleProvider>
          <BreakpointProvider>
            <SidebarProvider>
              <RouterProvider router={router} />
            </SidebarProvider>
          </BreakpointProvider>
        </LocaleProvider>
      </ThemeProvider>
    </AuthProvider>
  );
}

export default App;