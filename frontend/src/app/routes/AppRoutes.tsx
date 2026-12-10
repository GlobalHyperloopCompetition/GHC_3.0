import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import Loading from "@/components/layout/Loading";
import RouteMetadata from "./RouteMetadata";

const HomePage = lazy(() => import("@/pages/home/HomePage"));
const ActivityPage = lazy(() => import("@/pages/about/ActivityPage"));
const MissionPage = lazy(() => import("@/pages/about/MissionPage"));
const TeamPage = lazy(() => import("@/pages/about/TeamPage"));
const AdminRegistrationsPage = lazy(
  () => import("@/pages/admin/AdminRegistrationsPage"),
);
const AdminFilesPage = lazy(() => import("@/pages/admin/AdminFilesPage"));
const AdminUsersPage = lazy(() => import("@/pages/admin/AdminUsersPage"));
const CategoriesPage = lazy(() => import("@/pages/categories/CategoriesPage"));
const ContactPage = lazy(() => import("@/pages/contact/ContactPage"));
const DashboardPage = lazy(() => import("@/pages/dashboard/DashboardPage"));
const Submission1Page = lazy(
  () => import("@/pages/dashboard/Submission1Page"),
);
const Submission2Page = lazy(
  () => import("@/pages/dashboard/Submission2Page"),
);
const Submission3Page = lazy(
  () => import("@/pages/dashboard/Submission3Page"),
);
const ProfilePage = lazy(() => import("@/pages/dashboard/ProfilePage"));
const SettingsPage = lazy(() => import("@/pages/dashboard/SettingsPage"));
const DocumentsPage = lazy(() => import("@/pages/documents/DocumentsPage"));
const GHCOnePage = lazy(() => import("@/pages/events/Ghc1Page"));
const LectureSeriesPage = lazy(
  () => import("@/pages/events/LectureSeriesPage"),
);
const FetchUidPage = lazy(() => import("@/pages/fetchuid/FetchUidPage"));
const Gallery2025Page = lazy(() => import("@/pages/gallery/Gallery2025Page"));
const Gallery2026Page = lazy(() => import("@/pages/gallery/Gallery2026Page"));
const LoginPage = lazy(() => import("@/pages/auth/LoginPage"));
const SignupPage = lazy(() => import("@/pages/auth/SignupPage"));

const routeEntries = [
  { path: "/", Component: HomePage },
  { path: "/about/activity", Component: ActivityPage },
  { path: "/about/mission", Component: MissionPage },
  { path: "/about/team", Component: TeamPage },
  { path: "/admin/registrations", Component: AdminRegistrationsPage },
  { path: "/admin/view-files", Component: AdminFilesPage },
  { path: "/admin/view-users", Component: AdminUsersPage },
  { path: "/categories", Component: CategoriesPage },
  { path: "/contact", Component: ContactPage },
  { path: "/dashboard", Component: DashboardPage },
  { path: "/dashboard/submission1", Component: Submission1Page },
  { path: "/dashboard/submission2", Component: Submission2Page },
  { path: "/dashboard/submission3", Component: Submission3Page },
  { path: "/dashboard/profile", Component: ProfilePage },
  { path: "/dashboard/settings", Component: SettingsPage },
  { path: "/documents", Component: DocumentsPage },
  { path: "/events/ghc1.0", Component: GHCOnePage },
  { path: "/events/lecture-series", Component: LectureSeriesPage },
  { path: "/fetchuid", Component: FetchUidPage },
  { path: "/gallery/ghc-2025", Component: Gallery2025Page },
  { path: "/gallery/ghc-2026", Component: Gallery2026Page },
  { path: "/login", Component: LoginPage },
  { path: "/signup", Component: SignupPage },
];

function RouteView({
  pathname,
  Component,
}: {
  pathname: string;
  Component: React.ElementType;
}) {
  return (
    <>
      <RouteMetadata pathname={pathname} />
      <Component />
    </>
  );
}

function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <h1 className="text-2xl">404 - Page Not Found</h1>
    </div>
  );
}

export default function AppRoutes() {
  return (
    <Suspense fallback={<Loading />}>
      <Routes>
        {routeEntries.map(({ path, Component }) => (
          <Route
            key={path}
            path={path}
            element={<RouteView pathname={path} Component={Component} />}
          />
        ))}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
