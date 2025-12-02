import { createRootRoute, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import Header from "../components/Header";
import Footer from "../components/Footer";
import CookieBanner from "../components/CookiesBanner";

export const Route = createRootRoute({
  component: () => {
    return (
      <>
        <Header />
        <Outlet />
        <Footer />
        <CookieBanner />
        <TanStackRouterDevtools />
      </>
    );
  },
});
