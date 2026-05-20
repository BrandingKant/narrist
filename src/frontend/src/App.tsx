import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { ThemeProvider } from "next-themes";
import Layout from "./components/Layout/Layout";

// Lazy imports for pages
const Home = () => import("./pages/Home").then((m) => ({ default: m.default }));
const ArticlePage = () =>
  import("./pages/ArticlePage").then((m) => ({ default: m.default }));
const CategoryPage = () =>
  import("./pages/CategoryPage").then((m) => ({ default: m.default }));
const SearchPage = () =>
  import("./pages/SearchPage").then((m) => ({ default: m.default }));
const WriterProfilePage = () =>
  import("./pages/WriterProfilePage").then((m) => ({ default: m.default }));
const ReaderProfilePage = () =>
  import("./pages/ReaderProfilePage").then((m) => ({ default: m.default }));
const WritePage = () =>
  import("./pages/WritePage").then((m) => ({ default: m.default }));
const WriterDashboard = () =>
  import("./pages/WriterDashboard").then((m) => ({ default: m.default }));
const AdminPage = () =>
  import("./pages/AdminPage").then((m) => ({ default: m.default }));

import React, { Suspense } from "react";
import LoadingSpinner from "./components/ui/LoadingSpinner";

const rootRoute = createRootRoute({
  component: () => (
    <Layout>
      <Outlet />
    </Layout>
  ),
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(Home))}
    </Suspense>
  ),
});

const articleRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/article/$slug",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(ArticlePage))}
    </Suspense>
  ),
});

const categoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/category/$slug",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(CategoryPage))}
    </Suspense>
  ),
});

const searchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/search",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(SearchPage))}
    </Suspense>
  ),
});

const writerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/writer/$username",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(WriterProfilePage))}
    </Suspense>
  ),
});

const readerProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reader/profile",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(ReaderProfilePage))}
    </Suspense>
  ),
});

const writeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/write",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(WritePage))}
    </Suspense>
  ),
});

const writerDashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/writer/dashboard",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(WriterDashboard))}
    </Suspense>
  ),
});

const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: () => (
    <Suspense fallback={<LoadingSpinner />}>
      {React.createElement(React.lazy(AdminPage))}
    </Suspense>
  ),
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  articleRoute,
  categoryRoute,
  searchRoute,
  writerDashboardRoute,
  writerRoute,
  readerProfileRoute,
  writeRoute,
  adminRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <RouterProvider router={router} />
    </ThemeProvider>
  );
}
